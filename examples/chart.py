import sys
from orbityao import OrbitYao, OrbitYaoError

try:
    response = OrbitYao().calculate("bazi", {
        "local": "2001-03-05T08:00", "zone": "Asia/Shanghai",
        "sex": "MALE", "query": "2024-01-02T07:15",
    })
    print(response["engine"], response["requestId"], list(response["result"]["chart"]))
except OrbitYaoError as exc:
    print(exc.status, exc.code, exc.request_id, file=sys.stderr)
    sys.exit(1)
