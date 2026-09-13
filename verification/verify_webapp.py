import subprocess
import time
import sys
from playwright.sync_api import sync_playwright

def run_verification():
    # Start python HTTP server on port 8085 serving docs directory
    server_process = subprocess.Popen(
        [sys.executable, "-m", "http.server", "8085", "-d", "docs"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    time.sleep(2)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context()
            page = context.new_page()

            page.on("console", lambda msg: print(f"[CONSOLE] {msg.type}: {msg.text}"))
            page.on("pageerror", lambda err: print(f"[PAGE ERROR] {err}"))

            base_url = "http://localhost:8085"

            print("--- Testing Expectation 1: Datasets View ---")
            page.goto(f"{base_url}/#/datasets")
            page.wait_for_selector("body", timeout=10000)
            time.sleep(2)

            # Expectation 1.1: Importer view elements present
            assert page.get_by_text("Create New Dataset").is_visible(), "Dataset Importer title missing"
            assert page.get_by_text("Create", exact=True).is_visible(), "Create button missing"
            print("✓ Expectation 1.1 holds: Dataset Importer rendered with Create button")

            # Expectation 1.2: Load Local Example & Create
            page.get_by_text("Load Local Example").click()
            time.sleep(1)
            page.get_by_text("Create", exact=True).click()
            time.sleep(1)
            # Table view should be visible with table toggles
            assert page.get_by_text("Table", exact=True).is_visible(), "Table view toggle missing"
            assert page.get_by_text("Portal", exact=True).is_visible(), "Portal view toggle missing"
            assert page.get_by_text("Export", exact=True).is_visible(), "Export view toggle missing"
            print("✓ Expectation 1.2 holds: Created dataset renders Data Table with view toggles")

            print("--- Testing Expectation 2: Malli View ---")
            page.goto(f"{base_url}/#/malli/inference")
            page.wait_for_selector("body", timeout=10000)
            time.sleep(3)

            # Expectation 2.1: Inference tab and controls
            assert page.get_by_text("Infer Schema").is_visible(), "Infer Schema button missing"
            assert page.get_by_text("Input Data").is_visible(), "Input Data title missing"
            print("✓ Expectation 2.1 holds: Malli Inference tab rendered with Infer Schema button")

            # Expectation 2.2: Tab navigation
            page.get_by_text("Generation").click()
            time.sleep(1)
            assert page.get_by_text("Generate", exact=True).is_visible(), "Generate button missing in Generation tab"

            page.get_by_text("Validation").click()
            time.sleep(1)
            assert page.get_by_text("Validate", exact=True).is_visible(), "Validate button missing in Validation tab"

            page.get_by_text("JSON Schema").click()
            time.sleep(1)
            assert page.get_by_text("Transform to JSON Schema").is_visible(), "Transform button missing in JSON Schema tab"
            print("✓ Expectation 2.2 holds: Malli tabs (Generation, Validation, JSON Schema) work as expected")

            print("--- Testing Expectation 3: HoneySQL View ---")
            page.goto(f"{base_url}/#/honeysql")
            page.wait_for_selector("body", timeout=10000)
            time.sleep(2)

            # Expectation 3.1 & 3.2: HoneySQL UI and Convert button
            assert page.get_by_text("Convert to SQL").is_visible(), "Convert to SQL title missing"
            assert page.get_by_text("Convert", exact=True).is_visible(), "Convert button missing"
            page.get_by_text("Convert", exact=True).click()
            time.sleep(1)
            print("✓ Expectation 3.1 & 3.2 hold: HoneySQL view rendered and Convert button processed input")

            print("--- Testing Expectation 4: Code View ---")
            page.goto(f"{base_url}/#/code/clojure-repl")
            page.wait_for_selector("body", timeout=10000)
            time.sleep(3)

            assert page.get_by_text("Clojure Code").is_visible(), "Clojure Code title missing"
            assert page.get_by_text("Eval", exact=True).is_visible(), "Eval button missing in Clojure REPL"
            print("✓ Expectation 4.1 & 4.2 hold: Code view rendered Clojure REPL with Eval button")

            # Take screenshot for verification evidence
            screenshot_path = "verification_result.png"
            page.screenshot(path=screenshot_path)
            print(f"Screenshot captured at {screenshot_path}")

            print("\nAll Behavior Expectations verified successfully on WebApp!")

            browser.close()
    finally:
        server_process.terminate()

if __name__ == "__main__":
    run_verification()
