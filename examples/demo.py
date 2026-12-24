import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "sdk" / "python"))
from orbityao_demo import demo, list_demos

if len(sys.argv) == 2 and sys.argv[1] == "--list":
    print(*list_demos(), sep="\n")
elif len(sys.argv) == 2 and sys.argv[1] in list_demos():
    print(json.dumps(demo(sys.argv[1]), ensure_ascii=False, indent=2))
else:
    sys.exit("Usage: python3 examples/demo.py --list | SAMPLE_ID")
