"""Check exact snapshot bytes locally. No network, git, or external packages."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "snapshot.json").read_bytes())


def verified(path, expected):
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != expected:
        raise SystemExit(f"SHA-256 mismatch: {path.name}")
    return json.loads(data)


api = verified(root / "openapi/orbityao.json", manifest["openapiSHA256"])
files = {p.stem: p for p in (root / "samples").glob("*.json")}
if len(files) != 26 or files.keys() != manifest["samples"].keys():
    raise SystemExit("Unexpected sample set")
for name, path in files.items():
    entry = manifest["samples"][name]
    pair = verified(path, entry["sha256"])
    if api["paths"][pair["path"]]["post"]["operationId"] != entry["operationId"]:
        raise SystemExit(f"Operation mismatch: {name}")
print(f"{manifest['snapshot']}: OpenAPI and {len(files)} samples verified")
