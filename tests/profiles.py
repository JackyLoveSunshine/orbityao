"""Targeted offline v2 and unchanged default-v1 client checks."""
import json
import os
import socket
import sys
from pathlib import Path
from unittest.mock import patch

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "sdk" / "python"))
from orbityao import OrbitYao, OrbitYaoError
from orbityao_demo import demo, list_demos

spec = json.loads((root / "openapi/orbityao-v2.json").read_text())
manifest = json.loads((root / "snapshot.json").read_text())
new_ids = list(manifest["v2"]["samples"])
assert len(new_ids) == 8 and list_demos()[-8:] == new_ids
if sys.argv[1:]:
    assert set(sys.argv[1:]) <= set(new_ids)
    new_ids = sys.argv[1:]

with patch.dict(os.environ, {"ORBITYAO_SANDBOX_KEY":"sample-test", "ORBITYAO_API_KEY":"sample-live"}, clear=True), \
        patch.object(socket, "socket", side_effect=AssertionError), patch("http.client.HTTPSConnection") as transport:
    conn = transport.return_value
    response = conn.getresponse.return_value
    response.status = 200
    requests = 0
    for sample_id in new_ids:
        pair = demo(sample_id)
        req, reply = pair["request"], pair["response"]
        operation = spec["paths"][pair["path"]]["post"]
        assert req in [example["value"] for example in operation["requestBody"]["content"]["application/json"]["examples"].values()]
        assert reply["requestId"] == "offline-" + sample_id
        assert reply["profile"] == {"id": req["profile"], "version": "1"}
        assert reply["result"]["chart"] and reply["result"]["sections"]
        response.read.return_value = json.dumps(reply).encode()
        for env, prefix, key in [("sandbox", "/sandbox", "sample-test"), ("production", "/api", "sample-live")]:
            assert OrbitYao(environment=env, api_version="v2").calculate(reply["engine"], req["input"], profile=req["profile"]) == reply
            method, url, body, headers = conn.request.call_args.args
            assert (method, url, json.loads(body)) == ("POST", prefix+pair["path"], req)
            assert headers["Authorization"] == "Bearer " + key
            requests += 1
    for sample_id, tool in ([] if sys.argv[1:] else [("bazi", "chart"), ("meihua_count", "count")]):
        pair = demo(sample_id)
        reply = pair["response"]
        response.read.return_value = json.dumps(reply).encode()
        assert OrbitYao().calculate(reply["engine"], pair["request"]["input"], tool=tool) == reply
        assert json.loads(conn.request.call_args.args[2]) == pair["request"]
        assert conn.request.call_args.args[1] == "/sandbox"+pair["path"]
        requests += 1
        profile = f"{reply['engine']}.{'standard' if tool=='chart' else tool}.v1"
        v2reply = {**reply, "apiVersion":"v2", "profile":{"id":profile,"version":"1"}}
        response.read.return_value = json.dumps(v2reply).encode()
        assert OrbitYao(api_version="v2").calculate(reply["engine"], pair["request"]["input"], tool=tool) == v2reply
        assert json.loads(conn.request.call_args.args[2]) == {**pair["request"], "apiVersion":"v2"}
        requests += 1
    pair = demo(new_ids[0]); req=pair["request"]
    for bad in ("v3", ""):
        try: OrbitYao(api_version=bad)
        except ValueError: pass
        else: raise AssertionError("invalid API version")
    try: OrbitYao().calculate("bazi", req["input"], profile=req["profile"])
    except ValueError: pass
    else: raise AssertionError("v1 accepted profile")
    assert conn.request.call_count == requests
    for status, result, expected in [(200,{**pair["response"],"profile":{"id":"bazi.standard.v1","version":"1"}},"INVALID_RESPONSE"), (422,{"error":{"code":"INVALID_INPUT"}},"INVALID_INPUT")]:
        response.status = status; response.read.return_value = json.dumps(result).encode()
        try: OrbitYao(api_version="v2").calculate("bazi",req["input"],profile=req["profile"])
        except OrbitYaoError as err: assert err.status == status and err.code == expected
        else: raise AssertionError("incorrect response accepted")
        requests += 1
    assert conn.request.call_count == conn.close.call_count == requests
print(f"Python targeted profiles: {len(new_ids)} fixed pairs; {requests} simulated requests passed")
