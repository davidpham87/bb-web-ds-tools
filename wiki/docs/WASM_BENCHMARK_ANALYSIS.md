# Frontend Performance Benchmarks & WebAssembly Adoption Analysis

## Executive Summary

This analysis benchmarks the CPU- and allocation-intensive data-science execution paths in `bb-web-ds-tools` using a compiled Closure `:advanced` Node.js release bundle (`shadow-cljs release bench` -> `target/bench.js`, 0 compiler warnings) to quantify where WebAssembly (DuckDB-WASM, Rust/Polars-WASM with `wasm32-simd128`, `zstd`/`lz4`-WASM, tree-sitter) delivers high ROI versus where ClojureScript/V8 JS should remain untouched—or be fixed directly in pure CLJS.

**Key Empirical Takeaways:**
1. **Tabular Ingestion & `js->clj` Boxing (`dataset_processing` + `impl.datasets`)**: Parsing 50,000 CSV rows (8 columns, 3,038 KB) takes **265.702 ms** in `Papa.parse` JS, jumps to **616.258 ms** in `dp/parse-dataset` (+350.6 ms / **56.9%** pure `js->clj :keywordize-keys true` persistent-map allocation overhead, **+79.1 MB** heap delta), and requires another **273.348 ms** in `ds/transform :row-maps -> :columnar` (**~890 ms** end-to-end before table filtering/sorting).
2. **Columnar Numerical Compute Gap (`Float64Array` vs CLJS)**: Aggregating `sum + mean + min + max` over 250k floats takes **59.975 ms** with idiomatic CLJS persistent-map `reduce` and **23.581 ms** with 4-pass `reduce +/min/max` over a persistent vector, versus **0.972 ms** (**257.07M floats/s, 1,961.30 MB/s, 0.5 KB heap**) in a tight linear-memory `js/Float64Array` loop—a **61.7×** speedup over persistent-map reduction and **24.3×** speedup over 4-pass CLJS reduction.
3. **Compression Bottleneck (`lz-string`)**: `lz/compressToEncodedURIComponent` sustains only **2.85–4.07 MB/s** across 10 KB–250 KB payloads (**72.025 ms** for ~250 KB JSON, **86.919 ms** for ~250 KB EDN), exceeding a 60 fps frame budget (16.6 ms) by **4.3–5.2×** even at 250 KB.
4. **Malli Inference Scaling (`components/malli/infer-schema`)**: Linear $O(N)$ throughput at **~3.5k rows/s** (**278.643 ms** at 1k rows, **1,413.125 ms** at 5k rows, **5,701.241 ms** at 20k rows). **93.1%** of runtime (`5,309.364 ms` at 20k rows) is inside `malli.provider/provide` structural traversal rather than `refine-schema-with-data` (`~392 ms`).
5. **Hidden Pure-CLJS Quadratic/Formatter Traps (Fix in CLJS, Not WASM)**:
   - `convert-data -> EDN` uses `cljs.pprint/pprint` (`src/bb_web_ds_tools/utils/dataset_processing.cljs:394`), taking **1,069.509 ms** at 1k rows and **10,149.640 ms** (**10.15 s**, 0.14 MB/s) at 10k rows—**138.2× slower** than `JSON.stringify` (`73.433 ms` on 10k rows).
   - `vfs/tree` (`src/bb_web_ds_tools/vfs/core.cljc:644-654`) performs an $O(D \times F)$ full-map scan with path regex splitting per directory, degrading from **3.155 ms** (50 files / 5 dirs) to **999.511 ms** (2,000 files / 80 dirs), whereas `vfs/search-files (:content? true)` scans 2,000 files / 1,539 KB in **8.926 ms** (**168.46 MB/s**).

---

## 1. Test Environment & Methodology

### Hardware & Runtime
- **Benchmark Harness**: [`test/bb_web_ds_tools/bench/frontend_bench.cljs`](../../test/bb_web_ds_tools/bench/frontend_bench.cljs) (compiled via `PATH="$HOME/.local/bin:$PATH" npx shadow-cljs release bench` to `target/bench.js`, size `1,237,863` bytes, 201 files, **0 compiler warnings**).
- **Execution Command**: `node target/bench.js` (default V8 flags, Closure Compiler `:advanced` optimizations, native Node module resolution for `papaparse` `^5.5.3`, `js-yaml` `^4.1.1`, `lz-string` `^1.5.0`).
- **Node.js / V8**: `v22.23.5` / V8 `12.4.254.21-node.57`
- **Host Hardware**: Linux `x64`, `2x Intel(R) Xeon(R) CPU @ 2.30GHz` (KVM virtualized, AVX2/FMA/SSE4.2), `7.77 GB` RAM (`8,345,567,232` bytes).
- **Timestamp**: `2026-12-08T08:37:22.402Z` (total suite wall time: `240.51 s`, DCE sink checksum: `19274871048`).

### Timing & Memory Protocol
- **Timer**: High-resolution monotonic `performance.now()`.
- **Warmup & Adaptive Iteration Policy**: Each benchmark runs a verified dry-run (`verify-fn` asserts exact output cardinality/round-trip equality), followed by JIT warmup iterations (`1–5` warmups depending on scale and dry-run duration) and `3–50` timed iterations (`iters`). Operations exceeding `4,000 ms` on dry-run reuse the dry-run as 1 warmup and run `3` timed iterations.
- **Statistics**: Reported `min`, `median`, `mean`, and linear-interpolated `p95` latencies in milliseconds; throughput computed from median latency (`rows/s`, `files/s`, `floats/s`, `ops/s`, and `MB/s` using `1 MiB = 1,048,576 B`).
- **Heap Delta (`process.memoryUsage().heapUsed`)**: Measured while holding a fresh output reference live across the `heapUsed` read (`--expose-gc` disabled). Positive values approximate retained structure + intermediate nursery footprint for that call; **large negative deltas** (e.g., `-117,218.0 KB` on 10k JSON round-trip) indicate V8 triggered a major/minor GC sweep mid-call that reclaimed garbage accumulated during prior iterations.
- **Dead-Code Elimination (DCE) Prevention**: Every dry-run, warmup, and timed iteration folds an $O(1)$ observable property of the returned value into a `volatile!` sink printed at process exit.

### Node.js vs. Browser Caveats
- **Single-Core Node vs. Browser Main Thread & Web Workers**: Node v22 runs the exact same V8 TurboFan JIT and Closure `:advanced` code as Chrome/Chromium, so JS/CLJS CPU and GC timings translate closely to a browser tab. However, in the browser app (`shadow-cljs.edn`), `sci-worker`, `pyodide-worker`, and `persistence-worker` (`@sqlite.org/sqlite-wasm`) run in dedicated Web Workers, whereas `datasets`, `malli`, `vfs/core`, and `share` currently execute on the **UI main thread**—meaning any operation above **16.6 ms** (or **50 ms** INP threshold) directly causes frame drops and input lag.
- **WebGPU / SIMD / Threads**: Node CPU benchmarks do not exercise browser WebGPU compute shaders (used by `@mediapipe/tasks-genai` for Gemma inference in `src/bb_web_ds_tools/views/gemma.cljs`) or OPFS synchronous access handles (`FileSystemSyncAccessHandle` in `src/bb_web_ds_tools/workers/persistence.cljs`), nor cross-origin `COOP`/`COEP` `SharedArrayBuffer` worker pools required by multi-threaded WASM builds.
- **Note on `views/datasets.cljs` Extra Pass**: Beyond `dp/parse-dataset`, [`prepare-dataset-rows`](../../src/bb_web_ds_tools/views/datasets.cljs#L36-L56) stamps a `:_uuid` (`str (random-uuid)`) on every row map and runs `dp/all-columns` before storing rows in `re-frame` `app-db`, adding further per-row allocation in live UI imports.

---

## 2. Measured Benchmark Results

All numbers below are exact outputs captured from `node target/bench.js`.

### Suite 1: CSV Parsing & Tabular Conversions (`1k`, `10k`, `50k` rows × 8 columns)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Papa.parse (JS) | 1k rows (57 KB) | 5/30 | 3.738 | 4.190 | 4.826 | 8.427 | 238.7k/s | 13.31 | 948.3 |
| dp/parse-dataset (:csv :columnar) | 1k rows (57 KB) | 5/30 | 9.199 | 10.744 | 11.987 | 17.410 | 93.1k/s | 5.19 | 2955.3 |
| ds/transform (:row-maps -> :columnar) | 1k rows (57 KB) | 5/30 | 4.568 | 4.667 | 4.791 | 5.548 | 214.3k/s | - | 2140.1 |
| ds/transform (:columnar -> :row-maps) | 1k rows (57 KB) | 5/30 | 1.633 | 1.729 | 1.892 | 2.669 | 578.3k/s | - | 1620.1 |
| ds/transform (:row-maps -> :rows) | 1k rows (57 KB) | 5/30 | 3.667 | 3.845 | 4.041 | 4.927 | 260.0k/s | - | 3115.1 |
| Papa.parse (JS) | 10k rows (590 KB) | 3/15 | 36.899 | 46.481 | 47.774 | 62.239 | 215.1k/s | 12.40 | 1718.4 |
| dp/parse-dataset (:csv :columnar) | 10k rows (590 KB) | 3/15 | 111.926 | 121.809 | 128.055 | 155.218 | 82.1k/s | 4.73 | 15606.2 |
| ds/transform (:row-maps -> :columnar) | 10k rows (590 KB) | 3/15 | 50.291 | 51.126 | 51.821 | 54.025 | 195.6k/s | - | -9152.4 |
| ds/transform (:columnar -> :row-maps) | 10k rows (590 KB) | 3/15 | 21.438 | 22.458 | 25.219 | 34.652 | 445.3k/s | - | -7265.7 |
| ds/transform (:row-maps -> :rows) | 10k rows (590 KB) | 3/15 | 41.049 | 49.073 | 51.476 | 63.416 | 203.8k/s | - | 7766.7 |
| Papa.parse (JS) | 50k rows (3038 KB) | 2/7 | 247.020 | 265.702 | 278.682 | 350.013 | 188.2k/s | 11.17 | 28475.7 |
| dp/parse-dataset (:csv :columnar) | 50k rows (3038 KB) | 2/5 | 605.177 | 616.258 | 681.926 | 794.190 | 81.1k/s | 4.82 | 79126.9 |
| ds/transform (:row-maps -> :columnar) | 50k rows (3038 KB) | 2/7 | 265.100 | 273.348 | 273.192 | 278.633 | 182.9k/s | - | 3104.7 |
| ds/transform (:columnar -> :row-maps) | 50k rows (3038 KB) | 2/7 | 179.967 | 200.993 | 200.535 | 216.515 | 248.8k/s | - | 10317.0 |
| ds/transform (:row-maps -> :rows) | 50k rows (3038 KB) | 2/7 | 246.889 | 273.986 | 270.297 | 294.931 | 182.5k/s | - | 29188.3 |

### Suite 2: Format Serialization, Parsing & Round-Trips (`1k`, `10k` rows × 8 columns)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| convert-data -> JSON | 1k rows (184 KB out) | 3/15 | 6.543 | 8.153 | 8.540 | 12.655 | 122.7k/s | 22.04 | 1683.3 |
| parse-dataset <- JSON | 1k rows (184 KB in) | 3/15 | 6.170 | 6.394 | 6.995 | 9.388 | 156.4k/s | 28.11 | 2205.8 |
| round-trip JSON (ser+parse) | 1k rows (184 KB) | 3/15 | 12.962 | 13.307 | 14.225 | 16.966 | 75.1k/s | 13.51 | 3888.9 |
| convert-data -> CSV | 1k rows (58 KB out) | 3/15 | 9.744 | 10.442 | 11.114 | 14.123 | 95.8k/s | 5.43 | 3930.3 |
| parse-dataset <- CSV | 1k rows (58 KB in) | 3/15 | 9.271 | 9.504 | 10.515 | 14.857 | 105.2k/s | 5.97 | 2994.3 |
| round-trip CSV (ser+parse) | 1k rows (58 KB) | 3/15 | 19.257 | 22.837 | 22.351 | 25.116 | 43.8k/s | 2.48 | 6989.3 |
| convert-data -> YAML | 1k rows (131 KB out) | 3/15 | 19.400 | 21.118 | 21.365 | 23.503 | 47.4k/s | 6.07 | -9716.8 |
| parse-dataset <- YAML | 1k rows (131 KB in) | 3/15 | 19.315 | 21.910 | 22.666 | 28.452 | 45.6k/s | 5.85 | -9078.3 |
| round-trip YAML (ser+parse) | 1k rows (131 KB) | 3/15 | 39.582 | 43.506 | 43.404 | 46.738 | 23.0k/s | 2.95 | -2525.2 |
| convert-data -> EDN | 1k rows (144 KB out) | 1/5 | 1032.444 | 1069.509 | 1085.690 | 1141.087 | 935.0/s | 0.13 | 6132.8 |
| parse-dataset <- EDN | 1k rows (144 KB in) | 3/15 | 38.235 | 39.733 | 41.232 | 46.230 | 25.2k/s | 3.56 | 6587.5 |
| round-trip EDN (ser+parse) | 1k rows (144 KB) | 1/5 | 1045.834 | 1074.948 | 1065.411 | 1082.535 | 930.3/s | 0.13 | -2026.7 |
| convert-data -> JSON | 10k rows (1859 KB out) | 2/5 | 68.471 | 73.433 | 73.835 | 82.293 | 136.2k/s | 24.73 | 1353.2 |
| parse-dataset <- JSON | 10k rows (1859 KB in) | 2/5 | 84.200 | 92.187 | 97.078 | 120.857 | 108.5k/s | 19.70 | 12231.4 |
| round-trip JSON (ser+parse) | 10k rows (1859 KB) | 2/5 | 140.615 | 157.592 | 159.775 | 177.376 | 63.5k/s | 11.53 | -117218.0 |
| convert-data -> CSV | 10k rows (600 KB out) | 2/5 | 114.226 | 119.647 | 119.121 | 121.932 | 83.6k/s | 4.90 | 9419.6 |
| parse-dataset <- CSV | 10k rows (600 KB in) | 2/5 | 110.802 | 120.324 | 126.688 | 157.477 | 83.1k/s | 4.87 | 10422.2 |
| round-trip CSV (ser+parse) | 10k rows (600 KB) | 2/5 | 229.402 | 241.954 | 248.390 | 276.378 | 41.3k/s | 2.42 | 12533.3 |
| convert-data -> YAML | 10k rows (1332 KB out) | 1/3 | 228.216 | 228.486 | 229.197 | 230.649 | 43.8k/s | 5.70 | 4171.6 |
| parse-dataset <- YAML | 10k rows (1332 KB in) | 1/3 | 197.284 | 207.668 | 207.927 | 217.713 | 48.2k/s | 6.27 | 9752.2 |
| round-trip YAML (ser+parse) | 10k rows (1332 KB) | 1/3 | 443.016 | 444.637 | 457.773 | 481.562 | 22.5k/s | 2.93 | 21325.4 |
| convert-data -> EDN | 10k rows (1469 KB out) | 1/3 | 10047.288 | 10149.640 | 10144.204 | 10227.079 | 985.3/s | 0.14 | -56489.7 |
| parse-dataset <- EDN | 10k rows (1469 KB in) | 1/3 | 412.221 | 414.853 | 427.289 | 450.799 | 24.1k/s | 3.46 | 12593.5 |
| round-trip EDN (ser+parse) | 10k rows (1469 KB) | 1/3 | 10564.497 | 10683.072 | 10648.562 | 10696.614 | 936.1/s | 0.13 | 37722.3 |

### Suite 3: Compression (`lz-string` URI Encoding & `utils/share`)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| lz/compressToEncodedURIComponent | ~10 KB JSON (10.6 KB -> 3.7 KB, 35.4%) | 5/25 | 2.536 | 2.666 | 3.142 | 4.768 | 375.0 ops/s | 3.88 | 714.8 |
| lz/decompressFromEncodedURIComponent | ~10 KB JSON (10.6 KB -> 3.7 KB, 35.4%) | 5/25 | 0.765 | 0.854 | 1.167 | 3.167 | 1171.2 ops/s | 12.11 | 220.1 |
| lz/compressToEncodedURIComponent | ~10 KB EDN (10.6 KB -> 3.8 KB, 35.6%) | 5/25 | 2.635 | 2.756 | 2.944 | 3.624 | 362.8 ops/s | 3.77 | 613.6 |
| lz/decompressFromEncodedURIComponent | ~10 KB EDN (10.6 KB -> 3.8 KB, 35.6%) | 5/25 | 0.775 | 0.831 | 0.969 | 1.776 | 1203.0 ops/s | 12.50 | 240.5 |
| lz/compressToEncodedURIComponent | ~50 KB JSON (50.3 KB -> 12.9 KB, 25.6%) | 3/15 | 11.788 | 12.055 | 13.230 | 17.400 | 83.0 ops/s | 4.07 | 2723.2 |
| lz/decompressFromEncodedURIComponent | ~50 KB JSON (50.3 KB -> 12.9 KB, 25.6%) | 3/15 | 2.633 | 2.798 | 3.422 | 6.004 | 357.4 ops/s | 17.55 | 702.3 |
| lz/compressToEncodedURIComponent | ~50 KB EDN (50.3 KB -> 13.0 KB, 25.9%) | 3/15 | 11.921 | 12.710 | 13.530 | 18.648 | 78.7 ops/s | 3.86 | -17306.4 |
| lz/decompressFromEncodedURIComponent | ~50 KB EDN (50.3 KB -> 13.0 KB, 25.9%) | 3/15 | 2.533 | 2.785 | 3.222 | 4.736 | 359.1 ops/s | 17.64 | 866.3 |
| lz/compressToEncodedURIComponent | ~250 KB JSON (253.8 KB -> 52.5 KB, 20.7%) | 2/7 | 64.315 | 72.025 | 73.649 | 89.301 | 13.9 ops/s | 3.44 | -10216.0 |
| lz/decompressFromEncodedURIComponent | ~250 KB JSON (253.8 KB -> 52.5 KB, 20.7%) | 2/7 | 11.711 | 13.002 | 15.337 | 23.068 | 76.9 ops/s | 19.06 | 3337.0 |
| lz/compressToEncodedURIComponent | ~250 KB EDN (254.1 KB -> 52.8 KB, 20.8%) | 2/7 | 69.148 | 86.919 | 86.505 | 108.791 | 11.5 ops/s | 2.85 | 13209.7 |
| lz/decompressFromEncodedURIComponent | ~250 KB EDN (254.1 KB -> 52.8 KB, 20.8%) | 2/7 | 11.712 | 12.002 | 15.237 | 27.020 | 83.3 ops/s | 20.67 | 3337.3 |
| share/encode-state (Transit+lz) | Transit+lz ~10 KB (2.8 KB URI) | 3/15 | 2.402 | 2.629 | 2.882 | 4.048 | 380.4 ops/s | 3.09 | 564.7 |
| share/decode-state (lz+Transit) | Transit+lz ~10 KB (2.8 KB URI) | 3/15 | 1.034 | 1.342 | 1.572 | 2.468 | 745.4 ops/s | 6.05 | 204.3 |

### Suite 4: Malli Schema Inference (`components/malli/infer-schema`, 8 mixed columns)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| mp/provide (base) | 1k rows (8 cols) | 3/15 | 256.276 | 268.875 | 272.648 | 296.797 | 3.7k/s | 2392.2 |
| malli/infer-schema (provide+refine) | 1k rows (8 cols) | 3/15 | 269.994 | 278.643 | 281.715 | 296.252 | 3.6k/s | -2552.9 |
| mp/provide (base) | 5k rows (8 cols) | 1/5 | 1280.050 | 1288.850 | 1295.193 | 1314.271 | 3.9k/s | 10898.7 |
| malli/infer-schema (provide+refine) | 5k rows (8 cols) | 1/5 | 1355.916 | 1413.125 | 1404.848 | 1453.500 | 3.5k/s | 3187.6 |
| mp/provide (base) | 20k rows (8 cols) | 1/3 | 5272.734 | 5309.364 | 5347.894 | 5446.362 | 3.8k/s | 33038.3 |
| malli/infer-schema (provide+refine) | 20k rows (8 cols) | 1/3 | 5689.088 | 5701.241 | 5736.200 | 5806.567 | 3.5k/s | 40033.4 |

### Suite 5: Workspace VFS Operations (`vfs/core`, `50`, `500`, `2,000` files)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| bulk vfs/write-file | 50 files (38 KB) | 3/20 | 2.161 | 2.696 | 3.745 | 8.993 | 18.5k/s | 13.92 | 1293.5 |
| vfs/tree | 50 files (38 KB) | 3/20 | 2.928 | 3.155 | 3.694 | 6.938 | 15.8k/s | - | 2944.2 |
| vfs/search-files (:content? true) | 50 files (38 KB) | 3/20 | 0.109 | 0.132 | 0.142 | 0.230 | 380.1k/s | 285.15 | 90.9 |
| vfs/search-files (path only) | 50 files (38 KB) | 3/20 | 0.072 | 0.086 | 0.093 | 0.137 | 581.5k/s | - | 54.1 |
| bulk vfs/write-file | 500 files (384 KB) | 2/10 | 19.238 | 21.001 | 22.851 | 31.913 | 23.8k/s | 17.89 | -2727.5 |
| vfs/tree | 500 files (384 KB) | 2/10 | 80.850 | 83.121 | 83.309 | 85.999 | 6.0k/s | - | -6908.4 |
| vfs/search-files (:content? true) | 500 files (384 KB) | 2/10 | 1.406 | 1.929 | 2.549 | 5.656 | 259.1k/s | 194.67 | 869.2 |
| vfs/search-files (path only) | 500 files (384 KB) | 2/10 | 0.929 | 0.952 | 0.999 | 1.180 | 525.2k/s | - | 516.6 |
| bulk vfs/write-file | 2000 files (1539 KB) | 1/5 | 83.127 | 84.441 | 84.771 | 87.387 | 23.7k/s | 17.81 | 5727.5 |
| vfs/tree | 2000 files (1539 KB) | 1/5 | 991.682 | 999.511 | 1020.670 | 1063.234 | 2.0k/s | - | 1045.9 |
| vfs/search-files (:content? true) | 2000 files (1539 KB) | 1/5 | 6.649 | 8.926 | 8.819 | 10.475 | 224.1k/s | 168.46 | 3551.0 |
| vfs/search-files (path only) | 2000 files (1539 KB) | 1/5 | 3.112 | 3.247 | 3.489 | 4.403 | 615.9k/s | - | 1950.6 |

### Suite 6: Columnar Numerical Aggregation Baseline (`sum + mean + min + max` over `50k`, `250k` floats)

| Operation | Scale | Warmup/Iter | Min (ms) | Median (ms) | Mean (ms) | P95 (ms) | Throughput | MB/s | Heap Delta (KB) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| cljs-vec reduce (persistent map acc) | 50k floats (390 KB f64) | 5/25 | 11.929 | 13.031 | 13.011 | 14.012 | 3.84M/s | 29.27 | 8989.4 |
| cljs-vec 4-pass (reduce +/min/max) | 50k floats (390 KB f64) | 5/25 | 3.916 | 4.015 | 4.089 | 4.497 | 12.45M/s | 95.02 | 781.4 |
| cljs-seq loop (first/next) | 50k floats (390 KB f64) | 5/25 | 3.707 | 3.783 | 3.905 | 4.338 | 13.22M/s | 100.84 | -11809.0 |
| js/Float64Array tight loop | 50k floats (390 KB f64) | 5/50 | 0.167 | 0.168 | 0.180 | 0.222 | 297.81M/s | 2272.10 | 0.5 |
| cljs-vec reduce (persistent map acc) | 250k floats (1953 KB f64) | 3/12 | 58.893 | 59.975 | 61.205 | 67.299 | 4.17M/s | 31.80 | -3377.7 |
| cljs-vec 4-pass (reduce +/min/max) | 250k floats (1953 KB f64) | 3/12 | 20.530 | 23.581 | 23.294 | 24.760 | 10.60M/s | 80.89 | 3904.9 |
| cljs-seq loop (first/next) | 250k floats (1953 KB f64) | 3/12 | 22.258 | 23.105 | 23.907 | 28.130 | 10.82M/s | 82.55 | -10724.6 |
| js/Float64Array tight loop | 250k floats (1953 KB f64) | 3/24 | 0.954 | 0.972 | 0.981 | 1.024 | 257.07M/s | 1961.30 | 0.5 |

---

## 3. Root-Cause Bottleneck Breakdown

### A. GC Pressure from Persistent Map/Vector Boxing & Row-Oriented Materialization
- Look at `dp/parse-dataset [:csv :columnar]` (`src/bb_web_ds_tools/utils/dataset_processing.cljs:152-154`):
  - `Papa.parse` parses 50k rows (3.04 MB) in **265.702 ms** (+28.5 MB JS objects).
  - Immediately afterwards, `(js->clj (.-data res) :keywordize-keys true)` spends **350.556 ms** allocating 50,000 `PersistentArrayMap` instances (400,000 boxed cell values + 400,000 keyword lookups), inflating heap delta to **+79.1 MB** (`79,126.9 KB`)—over **26×** the raw CSV byte size!
  - Despite its `:columnar` dispatch key, it returns `:row-maps`, forcing callers needing columnar layout to pay another **273.348 ms** in `ds/transform :row-maps -> :columnar`.
- In numerical loops (`Suite 6`), boxing `Number` values inside 32-way HAMT/radix-tree `PersistentVector` nodes plus polymorphic `cljs.core/+`/`min`/`max` dispatch caps throughput at **10.6–12.5M floats/s** (`4-pass`), dropping to **3.8–4.2M floats/s** when updating a persistent map accumulator (`+8.99 MB` garbage for 50k iterations). Moving to contiguous `Float64Array` linear memory eliminates per-element heap allocation (`0.5 KB` delta) and reaches **257–298M floats/s** (**24×–78× speedup**).

### B. UTF-16 String Copying & JS↔CLJS↔WASM Boundary Tax
- V8 stores JS strings internally as Latin-1 or UTF-16, while WASM linear memory consumes UTF-8 bytes (`TextEncoder` / `TextDecoder`).
- Passing a 10k-row array (`~1.86 MB` JSON / `~1.33 MB` YAML) across `clj->js` (`convert-data`) or `js->clj` (`parse-dataset`) requires walking every node and copying/interning strings:
  - `convert-data -> CSV` (10k rows, 600 KB) takes **119.647 ms**, slower than `convert-data -> JSON` (1,859 KB, **73.433 ms**), because `csv-export-xf` (`dataset_processing.cljs:356-358`) allocates a sanitized copy of every row map (`sanitize-row` regex check per string cell) before `clj->js` + `Papa.unparse`.
  - **Architectural Rule**: Any WASM adoption for tabular analytics MUST keep the dataset **resident inside WASM linear memory** (e.g., DuckDB tables or Apache Arrow IPC buffers in WASM/OPFS) and return only **paginated slices (`page-data`, 10–50 rows)** or **compact aggregated summary rows** across the boundary. Moving 50k row-maps back and forth across JS↔WASM on every keystroke would erase all WASM compute gains.

### C. Single-Threaded `lz-string` Bit-Packing (`src/bb_web_ds_tools/utils/share.cljs`)
- `lz-string` (`compressToEncodedURIComponent`) operates on JS UTF-16 strings using a JS object dictionary (`context_dictionary`) and character-by-character bit accumulation.
- Measured compression speed stays flat at **2.85–4.07 MB/s** (**72.025 ms** at 253.8 KB JSON; **86.919 ms** at 254.1 KB EDN), with URI-safe output still at **20.7%–20.8%** of input size (~52.5 KB, already well past typical browser URL length limits).
- Replacing `lz-string` with `zstd`-WASM or `lz4`-WASM (plus Base64URL) directly eliminates main-thread stutter for large share links and workspace/OPFS snapshot compression.

### D. Malli Recursive Structural Walking (`src/bb_web_ds_tools/components/malli.cljc`)
- `infer-schema` (`malli.cljc:309-326`) runs **278.643 ms** (1k rows), **1,413.125 ms** (5k rows), and **5,701.241 ms** (20k rows, **+40.0 MB** heap).
- Profiling `mp/provide` separately reveals **93.1%** (`5,309.364 ms` at 20k rows) is spent in `malli.provider/provide` constructing and merging per-row map schemas (`-provide`), while `refine-schema-with-data` adds **~392 ms** (allocating lazy `map` / `remove nil?` column seqs per `:leaf` in `annotate-schema` and building persistent `#{}` string sets in `refine-enum`).
- At 50k+ rows, running un-sampled `infer-schema` on the UI thread freezes the browser tab for >14 seconds.

### E. Non-WASM Software Regressions Uncovered by Benchmarks
Two severe bottlenecks measured in Suites 2 and 5 are pure-CLJS implementation choices—not JS/CLJS VM limits—and **should be fixed directly in ClojureScript before considering WASM**:
1. **`cljs.pprint/pprint` in `convert-data` (`dataset_processing.cljs:394`)**: Takes **1,069.509 ms** for 1k rows (144 KB) and **10,149.640 ms** for 10k rows (1,469 KB) because `pprint` buffers logical blocks and computes column-width backtracking across the entire vector. Replacing `pprint/pprint` with `pr-str` (or compact streaming EDN output when `> 200` rows) drops 10k serialization from ~10.1 s to tens of milliseconds.
2. **`vfs/tree` $O(D \times F)$ Scan (`vfs/core.cljc:644-654`)**: `build-tree-node` scans all `(vals files)` and invokes `direct-child?` (`str/split #"/"` regex) inside every directory node, taking **999.511 ms** for 2,000 files / 80 dirs despite `bulk write-file` taking only **84.441 ms**. Pre-grouping `(group-by #(parent-path (:file/path %)) (vals files))` once at the root of `tree` reduces complexity from $O(D \times F)$ to $O(F)$.

---

## 4. 3-Tier Prioritized WebAssembly Adoption Roadmap

| Tier | Target Workload & Module | Measured Baseline (CLJS/JS) | Recommended WASM Stack | Expected Impact & Boundary Strategy |
|---|---|---|---|---|
| **Tier 1 (High ROI)** | **Large Tabular Ingestion, Filtering, Sorting & Aggregations** (`dataset_processing.cljs`, `impl/datasets.cljc`, `views/datasets.cljs`) | **616.3 ms** CSV parse + **273.3 ms** transpose (50k rows); **23.6–60.0 ms** agg (250k floats) | **DuckDB-WASM** (or **Rust/Polars-WASM** w/ `wasm32-simd128`) in a Web Worker | Stream CSV/Parquet/Arrow straight into WASM columnar tables; push `process-table-data` filter/sort/group-by to SQL/SIMD; cross boundary only with `page-data` (10–50 rows). Enables 100k–1M+ row datasets with sub-10 ms queries. |
| **Tier 1 (High ROI)** | **State/Snapshot Compression** (`utils/share.cljs`, `vfs/persistence.cljs`) | **72.0–86.9 ms** compress at ~250 KB (**2.85–3.44 MB/s**) | **`zstd`-WASM** or **`lz4`-WASM** + Base64URL | **10×–40× faster** compression (`~30–300 MB/s`) + tighter payloads for share links & OPFS/SQLite snapshot blobs; keep Transit/EDN serialization in CLJS, pass raw UTF-8 `Uint8Array` into WASM. |
| **Tier 1 (Existing)** | **On-Device LLM Inference** (`views/gemma.cljs`) | Main-thread WASM+WebGPU already integrated via `@mediapipe/tasks-genai` | Keep **MediaPipe GenAI WASM + WebGPU** | Already leverages GPU shaders + WASM memory for Gemma 2B/4 E2B/E4B inference (`llm/core.cljc`). Only ensure prompt construction (`build-prompt`) avoids copying multi-MB files synchronously. |
| **Tier 2 (Medium ROI)** | **Large-Corpus Full-Text Search & Streaming YAML/TOML** (`vfs/core.cljc`, `dataset_processing.cljs`) | `vfs/search-files` **8.93 ms** (2k files / 1.5 MB); YAML round-trip **444.6 ms** (10k rows) | **Rust WASM trigram/inverted index** + **`serde_yaml` / `toml`** | Worth adding only when VFS workspaces scale past **>1k–5k files / >5–10 MB** or need regex/fuzzy ranking without per-file `str/lower-case` allocations; or for large (>5 MB) YAML/JSON streaming into Arrow. |
| **Tier 2 (Medium ROI)** | **Editor Syntax Parsing / Linting** (`components/editor.cljs`) | Deferred to Monaco workers | **`web-tree-sitter` (WASM)** | Useful for structural Clojure/SQL/Python AST validation & LLM tool-call linting without spinning up full SCI/Pyodide runtimes. |
| **Tier 3 (Anti-WASM)** | **Re-frame `app-db` Transitions, Small Malli Validation, Vega-Lite Specs, UI Rendering** | `share` 10 KB **2.6 ms**; `vfs/write-file` 50 files **2.7 ms**; Vega spec `clj->js` **<1 ms** | **Keep in CLJS / JS** (plus sample `mp/provide` to `<=500` rows or compute col stats in Tier 1) | Crossing JS↔WASM requires serializing persistent maps/vectors (`clj->js` / JSON / Transit), costing more than the computation itself. Fix `pprint` (`10.15 s` -> `pr-str`) and `vfs/tree` (`1.00 s` -> `group-by`) directly in CLJS. |

---

## 5. Immediate Actionable Recommendations (Ordered by Impact/Effort)

1. **Quick Pure-CLJS Wins (Zero New Dependencies)**:
   - Replace `pprint/pprint` with `pr-str` (or row-count-gated pretty printing) in [`dataset_processing/convert-data`](../../src/bb_web_ds_tools/utils/dataset_processing.cljs#L394) -> eliminates the **10.15 s** 10k-row EDN export stall.
   - Refactor [`vfs/tree`](../../src/bb_web_ds_tools/vfs/core.cljc#L644-L654) to index children once via `(group-by #(parent-path (:file/path %)) (vals files))` -> eliminates the **1.00 s** 2,000-file $O(D \times F)$ tree stall.
   - Sample `input-data` (e.g., first 500 rows for `mp/provide`, streaming `min-max-by` / `refine-enum` directly over columns) in [`malli/infer-schema`](../../src/bb_web_ds_tools/components/malli.cljc#L309-L326) -> cuts 20k-row schema inference from **5.70 s** to **<200 ms**.
2. **Tier 1 WASM Integration**:
   - Move large dataset storage & query execution (`>5k rows` or Parquet/CSV files) into a dedicated **DuckDB-WASM Web Worker** (alongside the existing `persistence-worker` SQLite-WASM pattern), exposing Arrow/paginated row slices to `views/datasets.cljs` and `views/vega_lite/core.cljs`, and routing `honeysql` SQL directly to DuckDB-WASM.
   - Replace `lz-string` in `utils/share.cljs` with a compact **`zstd`-WASM / `lz4`-WASM** codec (with a backward-compatible decoder fallback prefix for existing `lz-string` URLs).

---

## 6. Post-Optimization & Tier-1 WASM Verification (Before vs. After)

All three pure-CLJS performance bottlenecks and both Tier-1 WASM integrations recommended in Sections 4–5 have now been implemented in production code and verified end-to-end on the updated release benchmark bundle (`shadow-cljs release bench`, `node target/bench.js`, Suites 1–7, timestamp `2026-12-08T12:42:13.965Z`, total wall time **`104.44 s`**, DCE sink checksum `22763775734` — down from **`240.51 s`** for Suites 1–6 alone).

### Live Production Integrations
- **Zstd-WASM (`@bokuweb/zstd-wasm` v0.0.28)**:
  - [`src/bb_web_ds_tools/utils/compression.cljs`](../../src/bb_web_ds_tools/utils/compression.cljs): Idempotent `init!` (0-arg in Node, `js/libs/zstd.wasm` in browser), `z1:` Base64URL-encoded Zstd framing (level 3) with chunked encoding, and seamless synchronous fallback to `lz-string` before WASM readiness or on legacy URLs.
  - [`src/bb_web_ds_tools/utils/share.cljs`](../../src/bb_web_ds_tools/utils/share.cljs): `encode-state` and `decode-state` delegate to `compression/compress-uri` / `compression/decompress-uri` while preserving backward compatibility for legacy `lz-string` URLs.
  - [`src/bb_web_ds_tools/vfs/persistence.cljs`](../../src/bb_web_ds_tools/vfs/persistence.cljs): Compresses persisted VFS Transit JSON snapshots exceeding `4096` chars via `z1:` Zstd-WASM.
  - [`src/bb_web_ds_tools/core.cljs`](../../src/bb_web_ds_tools/core.cljs): Triggers non-blocking `(compression/init!)` during app initialization.
- **DuckDB-WASM (`@duckdb/duckdb-wasm` v1.30.0)**:
  - [`src/bb_web_ds_tools/runtime/duckdb.cljs`](../../src/bb_web_ds_tools/runtime/duckdb.cljs): Worker lifecycle (`init!`, `terminate!`), `register-csv!`, `register-json!`, `register-rows!`, `query!`, `query-page!`, `summarize-table!`, `sync-datasets!`, and `:advanced`-safe Arrow Proxy (`StructRow`/`MapRow`) -> CLJS conversion.
  - [`src/bb_web_ds_tools/views/datasets.cljs`](../../src/bb_web_ds_tools/views/datasets.cljs): `"SQL (WASM)"` mode (`duckdb-sql-view`) enabling streaming local CSV ingest directly into DuckDB-WASM without storing full row maps in `app-db`, `SUMMARIZE (WASM)`, Monaco SQL execution, Portal export, and saving query outputs as datasets.
  - [`src/bb_web_ds_tools/views/honeysql.cljs`](../../src/bb_web_ds_tools/views/honeysql.cljs): `"Run on DuckDB-WASM"` compiles HoneySQL, syncs active datasets into DuckDB-WASM, and renders tabular SQL results with elapsed timing.

---

### A. Pure-CLJS Optimizations (Before vs. After)

| Optimization & Operation | Scale | Before Median (ms) | After Median (ms) | Speedup | Before -> After Throughput / Footprint |
|---|---|---:|---:|---:|---|
| **`convert-data -> EDN`** (`pprint` -> `pr-str` >200 items, [`dataset_processing.cljs`](../../src/bb_web_ds_tools/utils/dataset_processing.cljs#L360-L413)) | 1k rows (`144` -> `130 KB`) | 1,069.509 | **12.807** | **83.5×** | `935.0/s` (`0.13 MB/s`) -> **`78.1k/s`** (`9.94 MB/s`); `-9.7%` bytes |
| `round-trip EDN (ser+parse)` | 1k rows (`144` -> `130 KB`) | 1,074.948 | **53.932** | **19.9×** | `930.3/s` -> **`18.5k/s`** (`2.36 MB/s`) |
| **`convert-data -> EDN`** | 10k rows (`1,469` -> `1,322 KB`) | 10,149.640 | **178.099** | **57.0×** | `985.3/s` (`0.14 MB/s`) -> **`56.1k/s`** (`7.25 MB/s`); `-10.0%` bytes |
| `round-trip EDN (ser+parse)` | 10k rows (`1,469` -> `1,322 KB`) | 10,683.072 | **576.147** | **18.5×** | `936.1/s` -> **`17.4k/s`** (`2.24 MB/s`) |
| **`vfs/tree`** ($O(D \times F)$ scan -> $O(F)$ `index-children-by-parent` + $O(1)$ `parent-path`, [`vfs/core.cljc`](../../src/bb_web_ds_tools/vfs/core.cljc#L652-L686)) | 50 files (`5` dirs, `38 KB`) | 3.155 | **0.411** | **7.7×** | `15.8k/s` -> **`121.8k/s`**; heap `2,944.2` -> **`121.6 KB`** (`-95.9%`) |
| **`vfs/tree`** | 500 files (`25` dirs, `384 KB`) | 83.121 | **2.354** | **35.3×** | `6.0k/s` -> **`212.4k/s`** |
| **`vfs/tree`** | 2,000 files (`80` dirs, `1,539 KB`) | 999.511 | **11.836** | **84.4×** | `2.0k/s` -> **`169.0k/s`** (now `<16.6 ms` frame budget) |
| **`malli/infer-schema`** (500-row stride sampling + eager `annotate-schema` + `refine-enum` early-exit, [`malli.cljc`](../../src/bb_web_ds_tools/components/malli.cljc#L149-L374)) | 1k rows (8 cols) | 278.643 | **133.065** | **2.1×** | `3.6k/s` -> **`7.5k/s`** (un-sampled `mp/provide`: `245.068 ms`) |
| **`malli/infer-schema`** | 5k rows (8 cols) | 1,413.125 | **139.794** | **10.1×** | `3.5k/s` -> **`35.8k/s`** (un-sampled `mp/provide`: `1,302.100 ms`) |
| **`malli/infer-schema`** | 20k rows (8 cols) | 5,701.241 | **198.679** | **28.7×** | `3.5k/s` (`+40.0 MB` heap) -> **`100.7k/s`** (`+3.0 MB` heap, `-92.4%`) |

---

### B. Tier-1 WASM #1: Zstd-WASM vs. `lz-string` (Suite 3 Side-by-Side)

Zstd-WASM initialization (`compression/init!`): **`10.23 ms`** (one-time async startup).

| Workload & Payload | Legacy `lz-string` Median (ms) | Zstd-WASM Median (ms) | Speedup | `lz-string` Throughput (MB/s) | Zstd-WASM Throughput (MB/s) | URI Size (`lz` -> `z1:` Zstd) | URI Size Change |
|---|---:|---:|---:|---:|---:|---|---:|
| **Compress** ~10 KB JSON (`10,843 B`) | 2.851 | **0.286** | **10.0×** | 3.63 | **36.19** | `3,839 B` (`35.4%`) -> **`2,105 B`** (`19.4%`) | **-45.2%** |
| **Decompress** ~10 KB JSON (`10,843 B`) | 0.920 | **0.098** | **9.4×** | 11.24 | **106.03** | `3,839 B` -> **`2,105 B`** | **-45.2%** |
| **Compress** ~10 KB EDN (`10,893 B`) | 2.624 | **0.123** | **21.3×** | 3.96 | **84.61** | `3,873 B` (`35.6%`) -> **`2,130 B`** (`19.6%`) | **-45.0%** |
| **Decompress** ~10 KB EDN (`10,893 B`) | 0.846 | **0.064** | **13.2×** | 12.27 | **161.10** | `3,873 B` -> **`2,130 B`** | **-45.0%** |
| **Compress** ~50 KB JSON (`51,483 B`) | 12.351 | **0.427** | **28.9×** | 3.98 | **114.86** | `13,185 B` (`25.6%`) -> **`8,658 B`** (`16.8%`) | **-34.3%** |
| **Decompress** ~50 KB JSON (`51,483 B`) | 2.679 | **0.246** | **10.9×** | 18.33 | **199.85** | `13,185 B` -> **`8,658 B`** | **-34.3%** |
| **Compress** ~50 KB EDN (`51,504 B`) | 13.839 | **0.411** | **33.7×** | 3.55 | **119.48** | `13,317 B` (`25.9%`) -> **`8,826 B`** (`17.1%`) | **-33.7%** |
| **Decompress** ~50 KB EDN (`51,504 B`) | 2.687 | **0.234** | **11.5×** | 18.28 | **209.50** | `13,317 B` -> **`8,826 B`** | **-33.7%** |
| **Compress** ~250 KB JSON (`259,923 B`) | 69.859 | **2.027** | **34.5×** *(35.5× vs Sec. 2)* | 3.55 | **122.31** | `53,733 B` (`20.7%`) -> **`44,607 B`** (`17.2%`) | **-17.0%** |
| **Decompress** ~250 KB JSON (`259,923 B`) | 12.018 | **1.119** | **10.7×** *(11.6× vs Sec. 2)* | 20.63 | **221.47** | `53,733 B` -> **`44,607 B`** | **-17.0%** |
| **Compress** ~250 KB EDN (`260,188 B`) | 70.984 | **2.021** | **35.1×** *(43.0× vs Sec. 2)* | 3.50 | **122.81** | `54,018 B` (`20.8%`) -> **`45,107 B`** (`17.3%`) | **-16.5%** |
| **Decompress** ~250 KB EDN (`260,188 B`) | 11.850 | **1.083** | **10.9×** *(11.1× vs Sec. 2)* | 20.94 | **229.03** | `54,018 B` -> **`45,107 B`** | **-16.5%** |
| **`share/encode-state`** (~10 KB Transit, 65 rows) | 2.442 | **0.522** | **4.7×** *(5.0× vs Sec. 2)* | 3.32 | **15.55** | `2,895 B` -> **`1,867 B`** (`1.8 KB URI`) | **-35.5%** |
| **`share/decode-state`** (~10 KB Transit, 65 rows) | 0.968 | **0.249** | **3.9×** *(5.4× vs Sec. 2)* | 8.39 | **32.61** | `2,895 B` -> **`1,867 B`** (`1.8 KB URI`) | **-35.5%** |

*Key Result*: At ~250 KB, compression drops from **`69.9–86.9 ms`** (**4.2×–5.2× over** a 16.6 ms 60 fps frame budget, `+13.2 MB` heap) down to **`2.02 ms`** (`+113–115 KB` heap, **-99.1% heap delta**), while shrinking URI payloads by **16.5%–45.2%**.

---

### C. Tier-1 WASM #2: DuckDB-WASM (Worker) vs. CLJS/JS Baselines (Suite 7)

DuckDB-WASM worker initialization (`duckdb/selectBundle` -> `worker_threads.Worker` -> `duckdb-node-eh.worker.cjs` + `duckdb-eh.wasm`): **`1,649.97 ms`** (one-time background worker startup).

| Workload & Operation | Scale | Baseline (CLJS / JS) | DuckDB-WASM (Worker) | Comparison / Impact |
|---|---|---|---|---|
| **50k CSV Ingest** (`duckdb/register-csv!`) | 50k rows × 8 cols (`3,038 KB` / `3,111,570 B`) | `dp/parse-dataset`: **616.258 ms** *(Sec. 2)* / **671.313 ms** *(current)* (`+79.1–81.1 MB` heap); `dp` + `ds/transform -> :columnar`: **889.6–922.2 ms**; `Papa.parse` (JS): **260.6–265.7 ms** | **163.782 ms** (`min 161.890`, `p95 166.092`, **`305.3k rows/s`**, `18.12 MB/s`, **`+139.9 KB`** heap) | **3.8×–4.1× faster** than `dp/parse-dataset`, **5.4×–5.6× faster** than parse + columnar transpose, **1.6× faster** than raw `Papa.parse`, and **99.8% less JS heap allocation** |
| **Filtered + Sorted Page Query** (`duckdb/query!` `WHERE "score" > 50.0 ORDER BY "revenue" DESC LIMIT 25`) | 50k rows -> 25 rows | N/A in-memory without full-table CLJS `filter`/`sort` over 50k maps | **15.694 ms** (`min 10.213`, `p95 24.849`, **`63.7 ops/s`**, `+175.4 KB` heap) | Sub-frame (`<16.6 ms`) interactive filtering & sorting over worker-resident columnar data |
| **Paginated UI Query** (`duckdb/query-page!` `COUNT(*)` + `ILIKE '%North%' ORDER BY "revenue" DESC LIMIT 25`) | 50k rows -> 25 rows (`12,500` matching) | Requires main-thread full scan + count | **18.310 ms** (`min 16.193`, `p95 22.263`, **`54.6 ops/s`**, `+211.4 KB` heap) | Two sequential SQL round-trips (`COUNT` + `LIMIT 25` slice) off the UI main thread |
| **Full-Table Summary** (`duckdb/summarize-table!`) | 50k rows × 8 cols (`3,038 KB`) | No single-pass 8-column statistical profiler | **95.064 ms** (`min 90.447`, `p95 108.115`, **`526.0k rows/s`**, `31.21 MB/s`, `+185.8 KB` heap) | Exact `count`/`min`/`max`/`approx_unique`/`avg`/`std`/`q25`/`q50`/`q75`/`null%` across all 8 columns |
| **250k Float Aggregate** (`duckdb/query!` `SUM/AVG/MIN/MAX`) | 250k floats (`1,953 KB` f64) | `cljs-vec reduce (map acc)`: **59.975 ms** *(Sec. 2)* / **58.630 ms** *(current)*; `cljs-vec 4-pass`: **23.581 ms** *(Sec. 2)* / **19.036 ms** *(current)*; `js/Float64Array`: **0.879–0.972 ms** | **8.170 ms** (`min 7.838`, `p95 8.592`, **`30.60M/s`**, `233.45 MB/s`, `+44.7 KB` heap) | **7.2×–7.3× faster** than CLJS persistent-map `reduce`, **2.3×–2.9× faster** than 4-pass CLJS `reduce` (including worker IPC + Arrow decode); `Float64Array` remains `~9.3×` faster when data is already a local typed array |

*Post-Verification Engineering Note*: Running Suite 7 against real `@duckdb/duckdb-wasm` in Closure `:advanced` mode also caught and resolved a production bug in `runtime/duckdb.cljs` where `goog.object/get` (`key in obj`) returned `undefined` on Apache Arrow v17 `StructRow` / `MapRow` `Proxy` objects (`"toJSON" in row === false`), replacing those lookups with `unchecked-get` (`obj["toJSON"]`).

---

## 7. Verification Log

### Baseline Verification (Pre-Optimization)
- **Release Benchmark Build**: `PATH="$HOME/.local/bin:$PATH" npx shadow-cljs release bench` -> exit `0` (`201` files, `0` warnings, output `target/bench.js` = `1,237,863` B).
- **Benchmark Run**: `node target/bench.js` -> exit `0` (`240.51 s`, all assertion checks passed).
- **Unit Test Suite Isolation (`npm test`)**: `PATH="$HOME/.local/bin:$PATH" npm test` -> exit `0`, Karma ChromeHeadless **Executed 82 of 82 SUCCESS** (`26.17 secs`), confirming `test/bb_web_ds_tools/bench/frontend_bench.cljs` is excluded from `:test` (`:ns-regexp "bb-web-ds-tools.*-test$"`).

### Post-Optimization & Tier-1 WASM Verification
- **Release Benchmark Build**: `PATH="$HOME/.local/bin:$PATH" npx shadow-cljs release bench` -> exit `0` (`207` files, `0` warnings, output `target/bench.js` = `1,258,991` B).
- **Benchmark Run (Suites 1–7)**: `node target/bench.js` -> exit `0` (`104.44 s`, sink checksum `22763775734`, all Zstd-WASM, DuckDB-WASM Worker, and CLJS assertions passed).
- **Unit & Integration Test Suite (`npm test`)**: `PATH="$HOME/.local/bin:$PATH" npm test` -> exit `0`, Karma ChromeHeadless **Executed 102 of 102 SUCCESS** (`18.886 secs`), confirming all Zstd-WASM, DuckDB-WASM, pure-CLJS perf regression, and existing UI tests pass and `frontend_bench.cljs` produces `0` matches in `target/test/` (`:ns-regexp "bb-web-ds-tools.*-test$"`).

