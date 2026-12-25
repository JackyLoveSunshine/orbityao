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
v2 = manifest["v2"]
api_v2 = verified(root / "openapi/orbityao-v2.json", v2["openapiSHA256"])
if files.keys() != manifest["samples"].keys() | v2["samples"].keys():
    raise SystemExit("Unexpected sample set")
for spec, entries in [(api, manifest["samples"]), (api_v2, v2["samples"])]:
    for name, entry in entries.items():
        pair = verified(files[name], entry["sha256"])
        if spec["paths"][pair["path"]]["post"]["operationId"] != entry["operationId"]:
            raise SystemExit(f"Operation mismatch: {name}")
print(f"{manifest['snapshot']} and {v2['snapshot']}: both OpenAPI documents and {len(files)} samples verified")
