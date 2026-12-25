import json
import os
import socket
import sys
from pathlib import Path
from unittest.mock import patch

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "sdk" / "python"))
with patch.dict(os.environ, {}, clear=True), patch.object(socket, "socket", side_effect=AssertionError):
    from orbityao_demo import demo, list_demos

    spec = json.loads((root / "openapi/orbityao.json").read_text(encoding="utf-8"))
    ids = []
    for path, item in spec["paths"].items():
        post = item["post"]
        for name, example in post["requestBody"]["content"]["application/json"]["examples"].items():
            engine, tool = post["operationId"].split("_")
            key = post["operationId"].removesuffix("_chart") + ("" if name == "standard" else "_" + name)
            ids.append(key)
            pair = demo(key)
            assert pair["path"] == path and pair["request"] == example["value"]
            reply = pair["response"]
            assert reply["requestId"] == "offline-" + key and reply["engine"] == engine
            assert reply["mode"] == pair["request"]["mode"] and reply["apiVersion"] == "v1"
            assert reply["result"]["sections"]
            if tool == "chart":
                assert reply["result"]["chart"] and "professional" in reply["result"]
            else:
                assert reply["tool"] == tool
            reply.clear()
            assert demo(key)["response"]["engine"] == engine
    assert len(set(ids)) == 26 and ids == list_demos()[:len(ids)]
    for bad in ("../openapi/orbityao", "unknown", "", None, {}):
        try:
            demo(bad)
        except ValueError:
            continue
        raise AssertionError("unexpected sample")
print("26 offline pairs passed")
