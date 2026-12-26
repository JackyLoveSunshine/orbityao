# OrbitYao server SDK

Zero runtime dependencies. Use Node.js 20+ (ES modules with TypeScript declarations) or Python 3.10+.
The client sends requests to the hosted API. The MIT license covers the SDK only.
[Examples and documentation](https://github.com/JackyLoveSunshine/orbityao)
include offline demos in the source checkout. The packages contain only the live client.

For a sandbox call, configure a scoped v1 BaZi key as ORBITYAO_SANDBOX_KEY using server-side secret storage.
Choose **one** snippet. Running it sends one live request against sandbox limits.

```js
import {OrbitYao} from 'orbityao'
const input = {local:'2001-03-05T08:00', zone:'Asia/Shanghai', sex:'MALE', query:'2024-01-02T07:15'}
const response = await new OrbitYao().calculate('bazi', input)
console.log(response.result.chart.day)
```

```python
from orbityao import OrbitYao
data = dict(local="2001-03-05T08:00", zone="Asia/Shanghai", sex="MALE", query="2024-01-02T07:15")
response = OrbitYao().calculate("bazi", data)
print(response["result"]["chart"]["day"])
```

Expected day pillar for this synthetic example: 丁卯. Do not put credentials in browser code or logs.
For HTTP 429, respect Retry-After. For timeouts, check usage before resubmitting.
