"""Offline contract checks. Run from the repository root."""
import json
import os
import runpy
import sys
from unittest.mock import patch

sys.path.insert(0, "sdk/python")
from orbityao import OrbitYao, OrbitYaoError

with open("openapi/orbityao.json") as f:
    spec = json.load(f)
with patch.dict(os.environ, {"ORBITYAO_SANDBOX_KEY":"sample-test", "ORBITYAO_API_KEY":"sample-live"}), \
        patch("http.client.HTTPSConnection") as transport:
    conn = transport.return_value
    response = conn.getresponse.return_value
    response.status = 200
    response.read.return_value = b'{"result":{"chart":{}},"engine":"bazi","requestId":"example"}'
    n = 0
    for path, item in spec["paths"].items():
        route = item["post"]
        engine, tool = route["operationId"].split("_")
        for example in route["requestBody"]["content"]["application/json"]["examples"].values():
            body = example["value"]
            for env, prefix, key in [("sandbox", "/sandbox", "sample-test"), ("production", "/api", "sample-live")]:
                OrbitYao(environment=env).calculate(engine, body["input"], tool=tool)
                transport.assert_called_with("orbityao-internal-s.tiboresetradar.workers.dev", timeout=20)
                method, target, data, headers = conn.request.call_args.args
                assert (method, target, json.loads(data)) == ("POST", prefix+path, body)
                assert headers["Authorization"] == "Bearer " + key
                n += 1
    assert n == 52
    runpy.run_path("examples/chart.py")
    assert conn.request.call_args.args[1] == "/sandbox/developer/v1/engines/bazi/calculations"
    for status in [302, 401, 422, 429, 503]:
        response.status = status
        response.read.return_value = b'{"error":{"code":"TEST"}}'
        try:
            OrbitYao().calculate("bazi", {})
        except OrbitYaoError as e:
            assert e.status == status and e.code == "TEST"
        else:
            raise AssertionError(status)
    assert conn.request.call_count == n + 6
    assert conn.close.call_count == n + 6
    print("Python: 52 example requests, demo and failure paths passed")
