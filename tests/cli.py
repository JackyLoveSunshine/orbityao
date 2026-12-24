"""Regression checks for offline CLI messages. Requires Python and Node."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
for command in ([sys.executable, "-B", "examples/demo.py"], ["node", "examples/demo.mjs"]):
    for args, message in [
        ([], "Usage:"), (["unknown"], "Unknown sample ID"),
        (["../openapi/orbityao"], "Unknown sample ID"),
        (["bazi", "{}"], "Custom input"), (["  {}"], "Custom input"),
        (["[]"], "Custom input"), (["BAZI"], "Unknown sample ID"),
    ]:
        p = subprocess.run(command + args, cwd=root, capture_output=True, text=True, timeout=10)
        if p.returncode != 1 or p.stdout or message not in p.stderr:
            raise SystemExit(f"Unexpected failure response from {command[-1]} for {args}")
print("Both CLIs rejected invalid input with targeted diagnostics")
