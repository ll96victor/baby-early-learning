#!/usr/bin/env python
"""Real-browser acceptance for the static site.

Usage:
    python tools/e2e_check.py --base-url http://127.0.0.1:8765
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "data" / "resources.json").read_text(encoding="utf-8"))
TOTAL = len(DATA["resources"])


def run(base_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, viewport in [("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})]:
            context = browser.new_context(viewport=viewport, device_scale_factor=1)
            page = context.new_page()
            errors: list[str] = []
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

            page.goto(base_url, wait_until="networkidle")
            page.locator(".scene-card").first.wait_for(timeout=5000)
            assert page.locator(".scene-card").count() >= 1, f"{name}: missing scene cards"

            page.locator('[data-topic="all"]').click()
            page.locator(".resource-card").nth(TOTAL - 1).wait_for(timeout=5000)
            assert page.locator(".resource-card").count() == TOTAL, f"{name}: expected {TOTAL} cards"

            overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            assert not overflow, f"{name}: horizontal overflow detected"
            assert not errors, f"{name}: console errors: {errors}"
            context.close()
        browser.close()
    print(f"✓ E2E passed for {TOTAL} resources on desktop & mobile")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:8765")
    args = parser.parse_args()
    run(args.base_url)
