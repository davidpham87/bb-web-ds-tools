---
name: update-docs-gifs
description: Generate and update the feature showcase GIFs in docs/assets/gifs/ and keep README.md and wiki documentation in sync with the latest UI and features of bb-web-ds-tools.
---

# Update Docs & Feature Showcase GIFs

Use this skill whenever the UI, views, runtimes, or features of `bb-web-ds-tools` change and you need to regenerate the animated GIFs in `docs/assets/gifs/` and update `README.md` (and `wiki/` docs).

## Prerequisites

1. Node.js dependencies installed (`npm install --legacy-peer-deps` if needed).
2. Clojure CLI (`clojure`) available on `PATH` for `shadow-cljs` builds.
3. Python 3 with Pillow (`PIL`) installed for GIF frame assembly.
4. Chromium / Google Chrome available (auto-detected at `/usr/bin/google-chrome`, `/usr/bin/chromium`, or Playwright's bundled Chromium).

## Important Technical Notes

- **COEP Header:** `scripts/generate_doc_gifs.mjs` serves `docs/` with `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: credentialless` (NOT `require-corp`), which preserves `SharedArrayBuffer` for SQLite/Pyodide/WebR while allowing Tailwind CDN, Google Fonts, and WebR to load cleanly.
- **Automated Health & Quality Gates:** The script verifies `window.tailwind`, `window.vegaEmbed`, `crossOriginIsolated`, and no oversized unstyled SVGs before recording, and `scripts/assemble_gif.py` enforces a minimum distinct-frame count and delta compression (`disposal=1`) with a shared 256-color palette.
- **Monaco 0.58 Editing:** Code snippets are pasted progressively via native clipboard `Control+V` (compatible with Monaco `EditContext`) to avoid auto-closing bracket corruption.

## Step 1: Regenerate Showcase GIFs + QA Contact Sheets

Run the Playwright capture script with `--contact-sheets` to produce both the optimized `960x540` GIFs and 6-tile PNG contact sheets for visual inspection:

```bash
# Regenerate all 10 showcase GIFs (rebuild production bundle first)
npm run update-docs-gifs -- --build --contact-sheets /tmp/bb-web-ds-gif-qa

# Regenerate only specific GIFs (fast iteration)
npm run update-docs-gifs -- --only overview,workspaces,malli,datasets --contact-sheets /tmp/bb-web-ds-gif-qa

# Use an already-running dev server (e.g., npx shadow-cljs watch app)
npm run update-docs-gifs -- --url http://localhost:8080

# List all available GIF targets
npm run update-docs-gifs -- --list
```

Available targets (output in `docs/assets/gifs/<name>.gif`):
- `overview`
- `malli`
- `honeysql`
- `vega-lite`
- `gemma`
- `pyodide`
- `webr`
- `datasets`
- `clojure-repl`
- `workspaces`

## Step 2: Visually Inspect & Verify Every GIF (Required)

1. Check dimensions, distinct frame counts, durations, and file sizes:

```bash
python3 -c "
import glob, os
from PIL import Image
for p in sorted(glob.glob('docs/assets/gifs/*.gif')):
    im = Image.open(p)
    print(f'{os.path.basename(p):20s} {im.size[0]}x{im.size[1]}  frames={getattr(im, \"n_frames\", 1):3d}  size={os.path.getsize(p)//1024:4d}KB')
"
```

2. Visually inspect the generated contact sheets (`*_sheet.png`) to confirm:
   - Tailwind dark theme and layout rendered properly (no unstyled HTML or giant SVGs).
   - Every demo reaches its live output state (Portal table/value, DuckDB-WASM rows/SUMMARIZE, Vega-Lite charts with zero JSON errors, Gemma Dashboard Plot + Generated Code, Pyodide pandas output, WebR stdout + scatter plot, Workspaces VFS tabs + explorer toggle + tool bridge).
   - No runtime error banners appear in the final hold frame.

## Step 3: Update Documentation (`README.md` and `wiki/`)

1. Check recent commits (`git log -n 10 --oneline`) for new UI capabilities, runtime upgrades, or renamed views/tabs.
2. Update `README.md` so:
   - Every GIF in `docs/assets/gifs/` is referenced with accurate alt text.
   - Feature descriptions match the current UI (e.g. unified VS Code-style VFS file tabs, hideable explorer, language-driven runtimes, DuckDB-WASM, Gemma 4 Tool Workbench, etc.).
   - Line width stays clean (~80 chars for prose per `agent.md`).
3. Update any corresponding `wiki/*.md` pages if their feature descriptions or workflows changed.
4. Confirm `git status` shows only intended changes.
