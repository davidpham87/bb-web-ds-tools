# Hammock Design: LLM Interface for All Front-End Tools

> *"Design is taking things apart so they can be put back together cleanly."* — Rich Hickey (*Design in Practice*, 2023)

This document applies **Hammock Driven Development** (2010), **Simple Made Easy** (2011), **The Language of the System** (2012), **The Database as a Value** (2012), and **Spec-ulation** (2016) to design an LLM interface capable of driving every front-end tool in `bb-web-ds-tools` (Workspaces VFS, Datasets, Malli, HoneySQL, Vega-Lite, SCI Clojure, Pyodide Python, WebR R, and Portal).

---

## 1. Stating the Problem Honestly

### What We Actually Want
A user opens `bb-web-ds-tools` in a browser and asks an LLM:
- *"Inspect `/data/sales.csv` in my Analysis workspace, infer a Malli schema, save it to `/schemas/sales.edn`, write a HoneySQL query for top regions, and build a Vega-Lite bar chart."*
- *"Run a quick Python pandas or Clojure SCI transform on `/data/sales.csv`, save the cleaned table to `/data/sales_clean.csv`, and open it in the Datasets table."*

### Real Constraints (Facts Before Code)
1. **Two wildly different model tiers:**
   - *Local on-device WASM/WebGPU models* (MediaPipe Gemma 2B/4B): tiny context window (2k–8k tokens), no native JSON function-calling protocol, sensitive to schema bloat.
   - *Remote frontier models* (BYOK Gemini / OpenAI / Anthropic): large context, native JSON Schema tool calling, streaming deltas.
2. **Data size vs. token budget:** A 20,000-row CSV cannot live inside chat prompts. The LLM needs *handles* (paths + metadata + samples), not raw megabytes.
3. **Browser-native execution:** Everything runs client-side across the main thread and Web Workers (SCI, Pyodide, WebR). Tool invocations are a mix of **pure synchronous `.cljc` functions** (Malli, HoneySQL, VFS ops), **Re-frame UI transitions** (navigate, open in Datasets/Portal), and **async worker RPCs** (SCI/Pyodide/WebR eval).
4. **Safety, agency & reversibility:** Users must be able to see proposed mutations/code runs, approve or reject sensitive operations, and **undo** any LLM step cleanly.

### What We Explicitly Reject (Anti-Patterns)
- **No OOP "Agent / Chain / ToolExecutor" class hierarchies** hiding state inside mutable singletons.
- **No duplicated tool schemas** (writing a Malli schema, then hand-writing JSON Schema, then hand-writing validation `if`s, then hand-writing prompt docs).
- **No 60-tool micro-API zoo** (`filter_csv`, `sort_csv`, `pivot_csv`, `rename_column`...) when a dozen orthogonal instruments + sandboxed code runtimes compose infinitely better.
- **No raw prompt-string mutations of `app-db`:** the LLM never mutates `app-db` directly — it proposes **typed command values** that pass through validation, policy, and the normal Re-frame/VFS transition pipeline.

---

## 2. Core Architectural Insight: 5 Orthogonal Instruments

```mermaid
flowchart LR
    User["User Prompt"] --> Loop["Pure Session Reducer (llm/loop.cljc)"]
    Loop -. "LLM request value" .-> Transport["Thin Provider Adapter (Gemma / Gemini / OpenAI / Mock)"]
    Transport -. "typed delta / tool-call events" .-> Loop
    Loop --> Policy["Approval Policy (auto vs confirm)"]
    Policy --> Registry["Declarative Tool Registry (domain/tools.cljc + Malli)"]
    Registry --> Pure["Pure .cljc Tools (VFS, Malli, HoneySQL)"]
    Registry --> Workers["Async Runtimes (SCI, Pyodide, WebR)"]
    Registry --> UI["Re-frame UI Commands (Datasets, Vega-Lite, Portal, Nav)"]
    Pure --> VFS["Immutable Workspace VFS Value"]
    Workers --> VFS
    UI --> VFS
    VFS -. "compact summaries + path handles" .-> Loop
```

### Instrument 1: Declarative Tool Registry (`domain/tools.cljc`) — Data, Not Wrappers
Every front-end capability is described **once** as an open Clojure map with namespaced keys and Malli schemas:

```clojure
(def tools
  {:vfs/list
   {:tool/id            :vfs/list
    :tool/group         :vfs
    :tool/doc           "List files and directories at a path in the active workspace."
    :tool/input-schema  [:map [:path {:optional true :default "/"} :string]]
    :tool/output-schema [:map [:entries [:vector :map]]]
    :tool/capability    :read
    :tool/approval      :auto
    :tool/exec          :vfs-fn}

   :vfs/read-file
   {:tool/id            :vfs/read-file
    :tool/group         :vfs
    :tool/doc           "Read a file from the active workspace (truncated to max-chars)."
    :tool/input-schema  [:map
                         [:path :string]
                         [:max-chars {:optional true :default 4000} [:int {:min 1 :max 50000}]]]
    :tool/output-schema [:map [:path :string] [:content :string] [:truncated? :boolean] [:rev :int]]
    :tool/capability    :read
    :tool/approval      :auto}

   :vfs/write-file
   {:tool/id            :vfs/write-file
    :tool/group         :vfs
    :tool/doc           "Create or update a file at path in the active workspace."
    :tool/input-schema  [:map [:path :string] [:content :string]]
    :tool/output-schema [:map [:path :string] [:rev :int] [:format :keyword]]
    :tool/capability    :write-vfs
    :tool/approval      :confirm}

   :malli/infer-file
   {:tool/id            :malli/infer-file
    :tool/group         :malli
    :tool/doc           "Infer a Malli schema from a workspace dataset file and optionally save it."
    :tool/input-schema  [:map
                         [:path :string]
                         [:max-enum {:optional true :default 10} :int]
                         [:save-to {:optional true} :string]]
    :tool/capability    :pure
    :tool/approval      :auto}

   :honeysql/compile
   {:tool/id            :honeysql/compile
    :tool/group         :honeysql
    :tool/doc           "Compile a HoneySQL EDN query map string into formatted SQL."
    :tool/input-schema  [:map [:query-edn :string]]
    :tool/capability    :pure
    :tool/approval      :auto}

   :vega-lite/preview
   {:tool/id            :vega-lite/preview
    :tool/group         :vega-lite
    :tool/doc           "Bind a workspace dataset file and Vega-Lite spec file and open the chart."
    :tool/input-schema  [:map [:data-path :string] [:spec-path :string]]
    :tool/capability    :ui-nav
    :tool/approval      :auto}

   :runtime/eval
   {:tool/id            :runtime/eval
    :tool/group         :code
    :tool/doc           "Evaluate Clojure (SCI), Python (Pyodide), or R (WebR) against active workspace files."
    :tool/input-schema  [:map
                         [:lang [:enum :clojure :python :r]]
                         [:code :string]]
    :tool/capability    :exec-runtime
    :tool/approval      :confirm}})
```

**Why this single data table pays for itself 4× over:**
1. **Native JSON Schema generation:** `malli.json-schema/transform` (already a dependency!) compiles `:tool/input-schema` directly into OpenAI/Gemini/Anthropic tool declarations.
2. **Compact Local-Model Prompts (Gemma):** A pure 20-line formatter renders only the selected tool subset (e.g., `:vfs` + `:malli`) into concise EDN signatures for small context windows.
3. **Automatic Input Validation & Self-Correction:** Before executing any tool call, validate `args` with `m/validate`. On failure, return `{:ok? false :error/type :tool/invalid-args :details (me/humanize (m/explain schema args))}` back to the LLM — the model immediately fixes its own malformed call without crashing the app!
4. **Testability:** `malli.generator/generate` can fuzz every tool handler automatically.

---

### Instrument 2: Workspace VFS as the Shared Conveyance Bus (Pass-by-Reference)

Because `bb-web-ds-tools.vfs.core` models the entire VFS as an **immutable persistent value with workspace isolation**:
- **Zero prompt bloat:** Tools exchange **VFS paths** (`/data/sales.csv`, `/schemas/sales.edn`, `/charts/bar.json`) plus bounded summaries (`row-count`, `columns`, first 5 rows, char count) instead of raw data blobs.
- **Zero-cost Sandboxed Forking ("AI Scratch Branch"):** Want an LLM to experiment safely without touching the user's real files? Because `vfs` is a persistent Clojure map, forking the active workspace into an isolated `"Analysis (AI Draft)"` workspace via `vfs/copy-entry` / `vfs/import-workspace` shares structure in O(1) memory. The user can inspect the resulting files/charts, diff revisions, and either **Accept (merge)** or **Discard** the draft workspace!
- **Cross-Tool Composition:**
  1. `:vfs/list` discovers `/data/sales.csv`.
  2. `:malli/infer-file` reads `/data/sales.csv`, writes `/schemas/sales.edn`.
  3. `:runtime/eval` (`:python` or `:clojure`) reads `/data/sales.csv`, writes `/data/sales_summary.json`.
  4. `:vega-lite/preview` binds `/data/sales_summary.json` + `/charts/revenue.json` and navigates the user straight to the interactive chart.

---

### Instrument 3: Epochal Session Log (Facts, Undo & Replay)

Instead of mutating a flat `[{:role :user :content "..."}]` vector, represent a conversation as an **append-only immutable log of typed facts** in `app-db`:

```clojure
{:session/id           "sess-1"
 :session/workspace-id "ws-analysis"
 :session/status       :idle ;; :idle | :awaiting-llm | :awaiting-approval | :executing-tools | :failed
 :session/gen          4     ;; monotonic cancellation/stale-reply token
 :session/budget       {:max-steps 8 :steps-used 2}
 :session/events
 [{:event/id "e1" :event/at 1700001 :event/kind :user/message :text "Chart sales by region"}
  {:event/id "e2" :event/at 1700002 :event/kind :tool/proposed
   :call/id "c1" :tool/id :vfs/read-file :args {:path "/data/sales.csv" :max-chars 2000}}
  {:event/id "e3" :event/at 1700002 :event/kind :tool/completed
   :call/id "c1" :ok? true :result {:path "/data/sales.csv" :rows 5 :columns [:region :revenue]}}
  {:event/id "e4" :event/at 1700004 :event/kind :tool/proposed
   :call/id "c2" :tool/id :vfs/write-file :args {:path "/charts/sales.json" :content "..."}}
  {:event/id "e5" :event/at 1700006 :event/kind :policy/approved :call/id "c2" :by :user}
  {:event/id "e6" :event/at 1700006 :event/kind :tool/completed
   :call/id "c2" :ok? true :result {:path "/charts/sales.json" :rev 1}
   :vfs/before-snapshot <vfs-val-before>
   :vfs/after-snapshot  <vfs-val-after>}]}
```

**What this gives us for free:**
- **Instant per-step Undo / Time Travel:** Restoring `:vfs/before-snapshot` on any `:tool/completed` fact rolls back the workspace atomically in O(1) time.
- **UI Projection (`reg-sub`):** The chat UI, tool-call timeline, diff inspector, and approval cards are **pure derived views** over `:session/events`.
- **Provider Message Projection:** Converting `:session/events` into OpenAI / Gemini / Gemma prompt payloads is a pure `(events->provider-messages events)` function — switch providers mid-session without losing history!

---

### Instrument 4: Pure Finite-State Orchestrator (`llm/loop.cljc`)

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> awaiting_llm : user/submit
    awaiting_llm --> idle : llm/final-answer
    awaiting_llm --> awaiting_approval : llm/tool-calls (any requires confirm)
    awaiting_llm --> executing_tools : llm/tool-calls (all auto-approved)
    awaiting_approval --> executing_tools : user/approve
    awaiting_approval --> awaiting_llm : user/reject (feeds rejection fact back to LLM)
    executing_tools --> awaiting_llm : tools/all-settled (within step budget)
    executing_tools --> idle : budget-exhausted
    awaiting_llm --> idle : user/cancel (bumps :session/gen)
    awaiting_llm --> failed : llm/error
    failed --> idle : user/retry-or-clear
```

- **100% pure `.cljc` state machine:** `(step session vfs event) -> {:session ... :vfs ... :effects [...]}`.
- **Cancellation by Generation Token (`:session/gen`):** Clicking "Stop" increments `:session/gen` and fires an `AbortController` effect; any late stream delta or worker reply carrying an older `:gen` is deterministically ignored.
- **Strict Step & Output Budgets:** Caps recursion (`:max-steps 8`), truncates large tool outputs at the boundary (`:max-chars 4000`) with an explicit `:truncated? true` flag and line/row counts so the LLM knows it can slice or filter via code instead of hallucinating.

---

### Instrument 5: Thin Provider-Agnostic Transport Adapters

| Adapter | Target | Tool-Calling Wire Format | Context Strategy |
|---|---|---|---|
| **Remote Frontier (Gemini / OpenAI / Anthropic)** | User-supplied API key (stored in memory/sessionStorage, never committed) or user proxy | Native `tools` JSON Schema derived via `malli.json-schema/transform` | Full tool set (~12 tools), streaming deltas |
| **Local On-Device Gemma (`@mediapipe/tasks-genai`)** | Browser WebGPU/WASM (zero external calls, 100% private) | Structured fenced EDN/JSON block (` ```tool-call {:tool :vfs/list :args {:path "/"}} ``` `) with strict parser + single-tool-per-turn mode | Curated 5-tool subset (active tool group + VFS) to respect 2k–8k token limits |
| **Deterministic Mock / Replay** | Automated `.cljc` / Karma tests | Scripted queue of proposals | Zero network, tests full loop + approval + VFS rollback |

---

## 3. Keeping the Tool Surface Small (The 12-Instrument Kit)

Instead of wrapping every UI button as a separate tool, expose **12 orthogonal instruments** grouped into 4 tiers:

| Group | Tools | Approval Default |
|---|---|---|
| **Workspace VFS** | `:vfs/list`, `:vfs/read-file`, `:vfs/search`, `:vfs/write-file`, `:vfs/move`, `:vfs/delete` | Reads `:auto`; Writes/Moves/Deletes `:confirm` (or `:auto` inside an isolated AI Draft workspace!) |
| **Data & Schemas** | `:datasets/summarize` (cols, types, sample rows), `:malli/infer`, `:malli/validate`, `:malli/generate`, `:honeysql/compile` | `:auto` (pure functions) |
| **Visualization & UI** | `:vega-lite/preview` (validates spec + renders chart), `:ui/navigate`, `:portal/submit` | `:auto` |
| **Sandboxed Compute (Meta-Tool)** | `:runtime/eval` (`{:lang :clojure | :python | :r :code "..."}` with workspace files mounted) | `:confirm` (shows code diff/preview before running) |

---

## 4. Phased Implementation Plan

1. **Phase 1 — Pure Tool Registry & Loop (`.cljc`):**
   - Create `src/bb_web_ds_tools/llm/tools.cljc` (declarative Malli tool registry + `malli.json-schema/transform` compiler + compact Gemma prompt formatter + input validator).
   - Create `src/bb_web_ds_tools/llm/loop.cljc` (pure FSM reducer + epochal event log + rollback helpers) with 100% pure `.cljc` unit & property tests.
2. **Phase 2 — Tool Execution Bridge (`.cljs`):**
   - Wire `src/bb_web_ds_tools/llm/executor.cljs` dispatching `:vfs/*`, `:malli/*`, `:honeysql/*`, `:vega-lite/*`, `:datasets/*`, and `:runtime/eval` against the active Workspace VFS, capturing `:vfs/before-snapshot` / `:vfs/after-snapshot`.
3. **Phase 3 — Transport Adapters & Assistant Drawer UI:**
   - Upgrade `views/gemma.cljs` to use the new `llm/loop` + fenced tool-call parser, and add an optional BYOK remote provider adapter in Settings.
   - Add a collapsible **Assistant Drawer** accessible from any tool view (Workspaces, Datasets, Vega-Lite, Malli, HoneySQL, Code) showing tool-call cards, Approve/Reject buttons, VFS file diffs, and 1-click Undo.
