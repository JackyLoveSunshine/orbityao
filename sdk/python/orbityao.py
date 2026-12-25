"""Server-side OrbitYao client (v1 by default, optional v2). Python 3.10+, standard library only."""
import http.client
import json
import os
import re

_HOST = "orbityao-internal-s.tiboresetradar.workers.dev"
_PATHS = {
    ('bazi', 'chart'): '/developer/v1/engines/bazi/calculations',
    ('ziwei', 'chart'): '/developer/v1/engines/ziwei/calculations',
    ('ziwei', 'stars'): '/developer/v1/engines/ziwei/studies/stars',
    ('ziwei', 'fly'): '/developer/v1/engines/ziwei/studies/fly',
    ('ziwei', 'software'): '/developer/v1/engines/ziwei/studies/software',
    ('qimen', 'chart'): '/developer/v1/engines/qimen/calculations',
    ('qimen', 'qin'): '/developer/v1/engines/qimen/studies/qin',
    ('qimen', 'cycle'): '/developer/v1/engines/qimen/studies/cycle',
    ('meihua', 'chart'): '/developer/v1/engines/meihua/calculations',
    ('meihua', 'count'): '/developer/v1/engines/meihua/studies/count',
    ('meihua', 'tone'): '/developer/v1/engines/meihua/studies/tone',
    ('meihua', 'knife'): '/developer/v1/engines/meihua/studies/knife',
    ('meihua', 'ox'): '/developer/v1/engines/meihua/studies/ox',
    ('liuren', 'chart'): '/developer/v1/engines/liuren/calculations',
    ('liuren', 'book'): '/developer/v1/engines/liuren/studies/book',
    ('liuren', 'clock'): '/developer/v1/engines/liuren/studies/clock',
    ('liuyao', 'chart'): '/developer/v1/engines/liuyao/calculations',
    ('liuyao', 'count'): '/developer/v1/engines/liuyao/studies/count',
    ('liuyao', 'tone'): '/developer/v1/engines/liuyao/studies/tone',
    ('liuyao', 'knife'): '/developer/v1/engines/liuyao/studies/knife',
    ('liuyao', 'ox'): '/developer/v1/engines/liuyao/studies/ox',
    ('liuyao', 'coins'): '/developer/v1/engines/liuyao/studies/coins',
    ('liuyao', 'coins2'): '/developer/v1/engines/liuyao/studies/coins2',
    ('liuyao', 'stalk'): '/developer/v1/engines/liuyao/studies/stalk',
    ('liuyao', 'castTime'): '/developer/v1/engines/liuyao/studies/castTime',
}


class OrbitYaoError(Exception):
    """Safe status summary without credentials or submitted chart data."""

    def __init__(self, status, code, request_id=None, retry_after=None):
        self.status, self.code = status, code
        self.request_id, self.retry_after = request_id, retry_after
        super().__init__(f"OrbitYao HTTP {status}: {code}")


class OrbitYao:
    def __init__(self, *, environment="sandbox", api_version="v1"):
        if environment not in ("sandbox", "production"):
            raise ValueError("Expected sandbox or production")
        if api_version not in ("v1", "v2"):
            raise ValueError("Expected v1 or v2 API version")
        self._api_version = api_version
        sandbox = environment == "sandbox"
        name = "ORBITYAO_SANDBOX_KEY" if sandbox else "ORBITYAO_API_KEY"
        self._key = os.environ.get(name, "")
        if not re.fullmatch(r"[!-~]+", self._key):
            raise ValueError(f"Missing or invalid {name}")
        self._prefix = "/sandbox" if sandbox else "/api"

    def calculate(self, engine, data, *, tool="chart", profile=None):
        """Pass the input object alone. Returns the complete success envelope."""
        if not isinstance(data, dict) or (engine, tool) not in _PATHS:
            raise ValueError("Expected a supported operation and input object")
        if profile is not None and (self._api_version != "v2" or not isinstance(profile, str) or not profile):
            raise ValueError("A non-empty profile requires API v2")
        mode = "CHART" if tool == "chart" else "STUDY"
        envelope = {"apiVersion": self._api_version, "mode": mode, "input": data}
        if profile is not None:
            envelope["profile"] = profile
        body = json.dumps(envelope, ensure_ascii=False, allow_nan=False).encode()
        conn = http.client.HTTPSConnection(_HOST, timeout=20)
        try:
            conn.request("POST", self._prefix + _PATHS[engine, tool].replace("/v1/", "/" + self._api_version + "/", 1), body,
                         {"Authorization": "Bearer " + self._key, "Content-Type": "application/json"})
            response = conn.getresponse()
            try:
                payload = json.loads(response.read())
            except (ValueError, UnicodeError):
                payload = None
            if not isinstance(payload, dict):
                payload = {}
            if response.status == 200 and isinstance(payload.get("result"), dict):
                if self._api_version == "v2":
                    expected = profile or f"{engine}.{'standard' if tool == 'chart' else tool}.v1"
                    actual = payload.get("profile")
                    if (payload.get("apiVersion") != "v2" or payload.get("mode") != mode or
                            payload.get("engine") != engine or (tool != "chart" and payload.get("tool") != tool) or
                            not isinstance(actual, dict) or actual.get("id") != expected or actual.get("version") != "1"):
                        raise OrbitYaoError(200, "INVALID_RESPONSE", payload.get("requestId"))
                return payload
            error = payload.get("error")
            code = error.get("code") if isinstance(error, dict) else None
            raise OrbitYaoError(response.status, code or "INVALID_RESPONSE",
                                payload.get("requestId"), response.getheader("Retry-After"))
        finally:
            conn.close()
