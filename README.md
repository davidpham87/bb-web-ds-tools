# 🛠️ bb-web-ds-tools: The "Swiss Army Knife" of Data Science 🇨🇭

> _Because sometimes you just want to run Python, R, Clojure, and a Large
> Language Model in your browser simultaneously while editing SQL and validating
> JSON schemas, and you don't want to open a new tab._

Welcome to **bb-web-ds-tools**, the project that looked at the separation of
concerns and said, "Nah." We've crammed an entire data science workstation into
a single ClojureScript Single Page Application. It's fast, it's local, and it's
slightly overwhelming!

![bb-web-ds-tools Overview](docs/assets/gifs/overview.gif)

## 🎩 The Magic Tricks (Features)

Here is everything this bad boy can do, right inside your browser:

### 1. 🧩 Malli Tools

**Schema Inference, Generation, Validation, & JSON Schema**

- **Inference:** Paste some messy EDN/JSON, and we'll tell you what the schema
  _should_ be. It's like a spellchecker for your data structures.
- **Generation:** Need dummy data? Give us a schema, and we'll vomit out 100
  rows of valid test data faster than you can say "faker.js".
- **Validation:** Check EDN, JSON, CSV, or TSV payloads against a Malli schema
  and catch sneaky bad data before production does.
- **JSON Schema:** Compile Malli specs straight into standard JSON Schema for
  every other tool that hasn't seen the Clojure light yet.

_Example:_

```clojure
;; Input Data
{:user {:name "Alice" :age 30 :active? true}}

;; Inferred Schema
[:map
 [:user
  [:map
   [:name :string]
   [:age :int]
   [:active? :boolean]]]]
```

![Malli Schema Tools Demo](docs/assets/gifs/malli.gif)

### 2. 🍯 HoneySQL Tools

**SQL Formatting for Clojurists**

- Stop writing SQL strings like a caveman. Write Clojure data structures, and
  we'll compile them into beautiful, syntax-highlighted SQL.
- _Why?_ Because `{:select [:*] :from [:users]}` is poetry, and
  `SELECT * FROM users` is yelling.
- **DuckDB-WASM Execution:** Don't just admire the formatted query—run your
  compiled SQL live in **DuckDB-WASM** directly against your loaded datasets.

_Example:_

```clojure
;; Input
{:select [:id :username :email]
 :from [:users]
 :where [:and
         [:= :active true]
         [:> :created_at "2023-01-01"]]}

;; Output
SELECT id, username, email FROM users WHERE (active = TRUE AND created_at > '2023-01-01')
```

![HoneySQL and DuckDB-WASM Demo](docs/assets/gifs/honeysql.gif)

### 3. 📈 Vega-Lite Visualization

**Charts on the Fly**

- Paste data (CSV, JSON, EDN, Markdown table - we eat it all).
- Write a Vega-Lite spec.
- **Boom.** Interactive charts.

_Example:_

```json
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {
    "values": [
      { "a": "A", "b": 28 },
      { "a": "B", "b": 55 }
    ]
  },
  "mark": "bar",
  "encoding": {
    "x": { "field": "a", "type": "nominal" },
    "y": { "field": "b", "type": "quantitative" }
  }
}
```

![Vega-Lite Visualization Demo](docs/assets/gifs/vega-lite.gif)

### 4. 🤖 Gemma LLM (Browser-side)

**Your Private AI Buddy**

- Run Google's Gemma model **locally** via MediaPipe and WebAssembly.
- **No API keys.** No data leaving your machine. Just your GPU fans spinning up
  like a jet engine.
- **Gemma 4 Tool Workbench:** Execute VFS scripts in Clojure, Python, or R and
  render live Vega-Lite dashboard plots side by side in a split workbench.
- **Demo Mode:** Zero-download simulator lets you try VFS tool calls, code
  generation, and dashboard plots right away without multi-GB weights.
- _Example URL:_ `/gemma-2b-it-gpu-int4.bin`

![Gemma LLM Tool Workbench Demo](docs/assets/gifs/gemma.gif)

### 5. 🐍 Pyodide Integration

**Python in the Browser**

- Full Python runtime via WASM. NumPy, Pandas, Scikit-learn included.
- Write Python code, run it, and inspect the output.

_Example:_

```python
import numpy as np
x = np.array([1, 2, 3])
print(x.mean()) # Output: 2.0
```

![Pyodide Python REPL Demo](docs/assets/gifs/pyodide.gif)

### 6. 🇷 WebR Integration

**R in the Browser**

- Run R code, use `dplyr` (if you install it), and perform statistical wizardry.

_Example:_

```r
x <- c(1, 2, 3)
mean(x) # Output: 2
```

![WebR R REPL Demo](docs/assets/gifs/webr.gif)

### 7. 📝 Code Editor & Datasets

**Monaco Editor & Local Data Hub**

- **Editor:** It's VS Code, but just the editor part. Syntax highlighting
  included.
- **Datasets:** Import CSVs/TSVs/JSON, edit in a grid, and use them across all
  other tools.
- **DuckDB-WASM & Export:** Query datasets with **DuckDB-WASM** SQL or
  one-click `SUMMARIZE`, and export tables as CSV, JSON, or EDN.

![Datasets and DuckDB-WASM Demo](docs/assets/gifs/datasets.gif)

### 8. 💻 ClojureScript REPL

**SCI (Small Clojure Interpreter)**

- Evaluate Clojure code dynamically. Interact with the running app. It's meta.

_Example:_

```clojure
(+ 1 2 3) ;; -> 6
(js/console.log "Hello from SCI")
```

![ClojureScript SCI REPL Demo](docs/assets/gifs/clojure-repl.gif)

### 9. 📂 Workspaces & Virtual File System

**A Mini IDE Inside Your Browser Tab**

- **Unified VS Code-Style VFS Shell:** Open multiple files in persistent
  workspace tabs with a hideable file explorer across Workspaces, Code,
  Datasets, and Malli views.
- **Isolated Workspaces:** Spin up named workspaces with separate file trees,
  search across files, and export or import `.workspace.edn` snapshots.
- **Monaco File Editing & Language-Driven Runtimes:** Create folders and edit
  CSV, JSON, EDN, Clojure, Python, or R files in Monaco with automatic syntax
  highlighting and language-driven runtime dispatch (SCI JIT, Pyodide ESM,
  WebR).
- **One-Click Tool Bridges:** Ship any file straight into other tools like
  `→ Datasets`, `→ Vega-Lite`, or `→ Malli` without copy-paste gymnastics.

![Workspaces Virtual File System Demo](docs/assets/gifs/workspaces.gif)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (Recent version)
- **Java** (For Clojure)
- **Clojure CLI** (The `clojure` or `bb` command needs to be on your path)

### Setup

1.  **Install Dependencies**

    ```bash
    npm install
    ```

    _This runs a `postinstall` script that copies a bunch of WASM and CSS files
    to the right places. Don't skip it._

2.  **Run the Dev Server**
    ```bash
    npx shadow-cljs watch app
    ```
    _Wait for it..._ Once it says "Build completed", open
    **http://localhost:8080**.

### Building for Production

Want to deploy this beast?

```bash
npm run build
```

This produces a `docs/` folder ready for GitHub Pages.

### Testing

We have tests! Real ones!

```bash
npm test
```

(Requires Chrome/Chromium installed)

### Updating Documentation GIFs

To regenerate the feature showcase GIFs in `docs/assets/gifs/`:

```bash
npm run update-docs-gifs -- --build
```

You can also regenerate specific GIFs with `--only` (e.g.
`npm run update-docs-gifs -- --only overview,workspaces`).

---

## 🏗️ Project Structure

- `src/bb_web_ds_tools/`: The brain.
  - `core.cljs`: The spinal cord.
  - `views/`: The pretty faces (UI).
  - `components/`: The lego bricks.
  - `events/`: The re-frame event handlers.
  - `runtime/`: The heavy lifters (SCI, Pyodide, WebR interfaces).
  - `utils/`: The helper functions.
  - `workers/`: The background elves (Web Workers).
  - `workspaces/`: The persistence layer (SQLite).
- `docs/`: The build artifact (and where the website lives).

---

## 🤝 Contributing

Found a bug? Want to add Julia support? Go for it.

1.  Fork it.
2.  Branch it.
3.  Fix it.
4.  Pull Request it.

_Disclaimer: We are not responsible for any browser crashes caused by loading
1GB CSV files into the main thread._

Happy Hacking! 👩‍💻👨‍💻

---

## 🛠️ CLI Tools

This project isn't just a web app; it exposes its internal logic as CLI tools via Babashka. You can run these commands locally to process data, format SQL, or work with schemas.

### 1. 📊 Datasets CLI
Convert between formats (CSV, JSON, EDN, YAML) and data structures (Row Maps, Columnar, Rows).

**Command:**
```bash
# Convert CSV to JSON
bb -m bb-web-ds-tools.cli.datasets convert --file data.csv --to json

# Convert Row Maps to Columnar (JSON to JSON)
bb -m bb-web-ds-tools.cli.datasets convert --file data.json --input-struct row-maps --output-struct columnar
```

**Equivalent Internal API:**
```clojure
(require '[bb-web-ds-tools.impl.datasets :as datasets])
(require '[bb-web-ds-tools.impl.io :as io])

(let [parsed (io/parse-string :csv "id,name\n1,Alice")]
  (-> parsed
      (datasets/transform :row-maps :columnar)
      (io/write-string :json)))
```

### 2. 🍯 HoneySQL CLI
Convert HoneySQL EDN data structures into raw SQL strings.

**Command:**
```bash
bb -m bb-web-ds-tools.cli.honeysql convert --file query.edn
```

**Equivalent Internal API:**
```clojure
(require '[bb-web-ds-tools.components.honeysql :as h])

;; The internal API evaluates the string using SCI
(h/convert-to-sql "{:select [:*] :from [:users]}")
;; => {:success true, :output "SELECT * FROM users", ...}
```

**Direct Library Usage ():**
The internal tool wraps HoneySQL to allow safe evaluation of EDN strings. If you are using the library directly in Clojure, you don't need the SCI layer.
```clojure
(require '[honey.sql :as sql])

;; Pass data directly
(sql/format {:select [:*] :from [:users]} {:inline true})
;; => ["SELECT * FROM users"]
```

### 3. 🧩 Malli CLI
Perform schema inference, data generation, and validation from the command line.

**Infer Schema:**
```bash
# Infer schema from a JSON/EDN file
bb -m bb-web-ds-tools.cli.malli infer --file data.json --max-enum 10
```

**Generate Data:**
```bash
# Generate 5 samples from a schema file
bb -m bb-web-ds-tools.cli.malli generate --file schema.edn --samples 5 --format json
```

**Validate Data:**
```bash
bb -m bb-web-ds-tools.cli.malli validate --schema schema.edn --file data.edn
```

**Equivalent Internal API:**
```clojure
(require '[bb-web-ds-tools.components.malli :as m])

;; Infer
(m/infer-schema [{:a 1} {:a 2}])

;; Generate
(m/generate-data [:map [:a int?]] 5 :edn)

;; Validate
(m/validate-data [:map [:a int?]] {:a 1})
```

**Direct Library Usage ():**
The  wrapper adds convenience (like auto-parsing strings, inferring enums/ranges). Here is how to do it with raw Malli:
```clojure
(require '[malli.provider :as mp])
(require '[malli.generator :as mg])
(require '[malli.core :as mc])

;; Infer
(mp/provide [{:a 1} {:a 2}])

;; Generate
(mg/generate [:map [:a int?]])

;; Validate
(mc/validate [:map [:a int?]] {:a 1})
```
