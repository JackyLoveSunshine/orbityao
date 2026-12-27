# OrbitYao SDK

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Developer console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console) · [API reference](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#docs)

## [OrbitYao Skill v0.1.1](skills/orbityao/SKILL.md) · Chinese charts in your AI assistant

Try the fixed BaZi example below. No account, key or installation needed to read it. For your own chart without API setup, use the [website](https://orbityao-internal-s.tiboresetradar.workers.dev/en/).

| Year | Month | Day | Hour |
| :---: | :---: | :---: | :---: |
| 辛巳 | 庚寅 | **丁卯** | 甲辰 |

The day stem is 丁. Ask “Why are there two sets of twelve stages?” The first table distinguishes stems. The second groups them by element. [Compare both readings](ACCESS.md#two-bazi-stage-tables).

Run 15 fixed chart examples from the source checkout with Node.js 20+. Supports BaZi, Zi Wei Dou Shu, Qi Men Dun Jia, Mei Hua Yi Shu, Da Liu Ren and Liu Yao. The other 19 SDK examples are study operations. The npm and PyPI client packages do not install this Skill.

```sh
git clone --depth 1 --branch skill-v0.1.1 https://github.com/JackyLoveSunshine/orbityao.git
cd orbityao
node skills/orbityao/scripts/example.mjs bazi
node skills/orbityao/scripts/example.mjs --list
```

**Install in this checkout · choose one**

```sh
node skills/install.mjs codex
node skills/install.mjs claude
```

Run the command from the new checkout. If an earlier attempt left an empty Skill folder, the installer can reuse that location. A different nonempty copy is preserved.

Reopen this project in your assistant. Ask “Show the offline Liu Yao example and its moving lines.” Expect lines 3 and 4. If needed invoke explicitly with Codex `$orbityao` or Claude Code `/orbityao`.

| Mode | Inputs | Access and Free beta quota |
| --- | --- | --- |
| Offline | Fixed charts | No API traffic or credits. Your AI host may use its own network. |
| Sandbox | Fixed requests | Network + scoped key, up to 100/day |
| Production | Your inputs | Network + scoped key, up to 20/day while credits remain |

Real inputs go to OrbitYao. Use [MCP setup](mcp/README.md) and confirm each call. Keep keys out of chat. The one-time 100 welcome credits do not refill daily. Both online modes share 6 requests/minute. Keys expire after 24 hours. [Limits and data handling](ACCESS.md#before-sending-personal-data)

Confirm the destination before sending personal data. The beta provides no guaranteed API deletion schedule or paid service agreement.

[Install, update, Windows and cross-project use](SKILL-GUIDE.md) · [Skill MIT](skills/orbityao/LICENSE)

## SDK

[Run a chart card · English field guide · TypeScript · errors · local packages](INTEGRATION.md)

[Install locally](INTEGRATION.md#local-package-checks) · [FAQ](INTEGRATION.md#faq) · [Compare two Zi Wei charts](INTEGRATION.md#compare-two-zi-wei-charts)

**SDK 0.4.1** · Use the source checkout for offline demos.

[npm](https://www.npmjs.com/package/orbityao/v/0.4.1) · [PyPI](https://pypi.org/project/orbityao/0.4.1/)

- Node.js 20+ — `npm install orbityao@0.4.1`
- Python 3.10+ — `python -m pip install orbityao==0.4.1`

Import the installed packages with `import { OrbitYao } from 'orbityao'` (Node.js) or `from orbityao import OrbitYao` (Python). Examples using relative paths require a source checkout.

[MCP server](mcp/README.md) · Sandbox by default. Live calls require scoped keys. The server is separate from the MIT client packages.

Calculate Chinese charts from your **server** and receive structured JSON. Try [the chart website](https://orbityao-internal-s.tiboresetradar.workers.dev/en/) without integrating an API. This repository contains lightweight Python and Node.js clients, TypeScript declarations and HTTP examples. Calculations require the hosted service. No local prediction model, browser key or third-party runtime package is needed.

Build a chart viewer, test an AI integration or compare structured chart data. [MIT client license](sdk/LICENSE) · [Free limits, privacy and support](ACCESS.md) · [Plans](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#plans)

## Try all 34 examples offline

Clone once using the commands below. If you already have a checkout, open its root and skip the clone step. Choose Python 3.10+ or Node.js 20+. No account, key, network or credits are needed after download. Or open [the BaZi JSON](samples/bazi.json) directly.

```bash
git clone https://github.com/JackyLoveSunshine/orbityao.git
cd orbityao
```

```bash
python3 examples/demo.py --list
python3 examples/demo.py bazi
```

```bash
node examples/demo.mjs --list
node examples/demo.mjs bazi
```

Replace `bazi` with an ID from [the example index](EXAMPLES.md), e.g. `ziwei_lunar` or `liuyao_castTime`. Each file pairs the API path and fixed synthetic request with the full saved response. Look for 辛巳, 庚寅, 丁卯, 甲辰 in the BaZi chart. Charts include sections and professional tables. Studies return sections. The `offline-` request ID is synthetic.

```python
from sdk.python.orbityao_demo import demo
print(demo("bazi")["response"]["result"]["chart"])
```

```js
import { demo } from './sdk/node/demo.mjs'
console.log(demo('bazi').response.result.chart)
```

Run the Python snippet from the checkout root or save the JS snippet there as an .mjs file. Keep the samples directory in place. Only fixed IDs work. Editing JSON never recalculates a chart. To verify exact file contents run `python3 -B tests/snapshot.py`. To check the examples run `python3 -B tests/demo.py` and `node tests/demo.mjs`. For live sandbox requests follow the steps below. Custom input requires production access.

The [SDK MIT license](sdk/LICENSE) covers client files under `sdk/`. The [Skill MIT license](skills/orbityao/LICENSE) separately covers `skills/orbityao/`. Include the notice when copying them. The hosted service and sample dataset are separate. [Read the usage and field guide](ACCESS.md) before integration. Free beta includes 100 one-time production credits, up to 20 production calls per day and 100 sandbox calls per day. Paid tiers are previews. Neither MIT license covers the installer `skills/install.mjs`.

## First live sandbox request

1. Register or sign in, then enable developer access in the [console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console). Choose **Sandbox** and **BaZi · Chart** (v1, no v2 suffix). Confirm the path is `/sandbox/developer/v1/engines/bazi/calculations`. Create one key and note the remaining sandbox quota.
2. Open the checkout root in Bash. Read the key without putting it in shell history.

```bash
read -rs -p 'Sandbox key: ' ORBITYAO_SANDBOX_KEY
echo
export ORBITYAO_SANDBOX_KEY
```

3. Choose **one** command. Each sends a real sandbox request. The first two print the engine, request ID and chart field names. Java and curl print the example response.

| Runtime | Command |
| --- | --- |
| Python 3.10+ | `PYTHONPATH=sdk/python python3 examples/chart.py` |
| Node.js 20+ | `node examples/chart.mjs` |
| Java 17 JDK | `java examples/Chart.java` |
| curl 7.76+ | `sh examples/chart.sh` |

Expect `bazi`, a live request ID and the chart fields `year`, `month`, `day`, `hour`. Check the console for one sandbox use, then revoke the test key. If the response is missing, check usage before retrying.

Run `unset ORBITYAO_SANDBOX_KEY` when finished. Do not paste keys into tickets, frontend code, repositories, URLs or logs. Revoke a leaked key in the console.

## Integrate the client

Copy [orbityao.py](sdk/python/orbityao.py) next to your Python service, or copy [sdk/node](sdk/node) into your Node.js application. No PyPI or npm install is required. Examples below assume the module is on the Python path or that you are using the repository's Node layout.

These snippets send live requests. Each needs a separate key for the matching operation. For the Python v2 demo use the checkout with `PYTHONPATH=sdk/python`.

```python
from orbityao import OrbitYao

client = OrbitYao()
reply = client.calculate("qimen", {"local":"2001-03-05T08:00", "zone":"Asia/Shanghai"})
print(reply["result"]["chart"].keys())
```

```js
import { OrbitYao } from './sdk/node/index.mjs'
const client = new OrbitYao()
const reply = await client.calculate('meihua', {count:5, branch:'WU'}, 'count')
console.log(reply.result.sections.length)
```

For TypeScript use the same ESM import and the supplied [declarations](sdk/node/index.d.mts). See [study.mts](examples/study.mts). Input fields depend on the operation. The declarations do not validate each input schema.

## Choose a calculation profile (API v2)

The client defaults to API v1 and standard calculations. Create a key for the **v2** operation in the matching environment. A v1 key cannot be reused for a v2 route. Select an explicit profile only when you need a different calculation convention; the returned `profile.id` and `profile.version` identify the selected convention. The same account limits apply.

```python
from orbityao import OrbitYao
from orbityao_demo import demo
pair = demo("bazi_common_v2")
reply = OrbitYao(api_version="v2").calculate("bazi", pair["request"]["input"], profile=pair["request"]["profile"])
print(reply["profile"])
```

```js
import { OrbitYao } from './sdk/node/index.mjs'
import { demo } from './sdk/node/demo.mjs'
const {request} = demo('qimen_qin_chart_v2')
const reply = await new OrbitYao({apiVersion:'v2'}).calculate('qimen', request.input, 'chart', {profile:request.profile})
console.log(reply.profile)
```

These examples use exact sandbox inputs. For arbitrary input use a production key scoped to the v2 operation and `environment="production"` (Python) or `environment:'production'` (Node). Keep keys on your server. See [calculation conventions and offline pairs](EXAMPLES.md); explicit profile IDs and their permitted input shapes are defined in the [v2 contract](openapi/orbityao-v2.json). The eight explicit v2 offline pairs are fixed local release-candidate snapshots, not evidence of live API availability. They require no key or credits for local replay.

## Six engines, 25 operations per API version

Omit the tool for a chart. For studies pass `tool="stars"` in Python or a third argument in Node. Names are case-sensitive. The [v1 OpenAPI](openapi/orbityao.json) and [v2 OpenAPI](openapi/orbityao-v2.json) each describe the same 25 operations. The [example index](EXAMPLES.md) includes 26 v1 offline pairs and eight additional explicit v2 profile pairs. V2 adds a `profile` to the request (optional for standard mode) and response.

| Engine | Chart | Study tools |
| --- | --- | --- |
| BaZi 四柱八字 | bazi | — |
| Zi Wei Dou Shu 紫微斗數 | ziwei | stars, fly, software |
| Qi Men Dun Jia 奇門遁甲 | qimen | qin, cycle |
| Mei Hua Yi Shu 梅花易數 | meihua | count, tone, knife, ox |
| Da Liu Ren 大六壬 | liuren | book, clock |
| Liu Yao 六爻 | liuyao | count, tone, knife, ox, coins, coins2, stalk, castTime |

## Sandbox and production

- Default **sandbox** accepts the exact documented examples only. Use `ORBITYAO_SANDBOX_KEY`. For example, keep the time, zone and sex fields unchanged. Only pass the inner `input` object to the SDK.
- For **production**, set `ORBITYAO_API_KEY` via a server secret manager. Use `OrbitYao(environment="production")` or `new OrbitYao({environment:'production'})`. Live calculations consume credits. Check the console for your current plan and limits. Never try a production key against sandbox or vice versa.
- For direct HTTP, POST JSON to the appropriate server URL plus path in the [live spec](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/openapi.json). Use `Authorization: Bearer <key>` and `Content-Type: application/json`. Send the full object with `apiVersion`, `mode` and `input`. Do not send cookies, browser Origin headers or compressed request bodies.
- Local clock fields use YYYY-MM-DDTHH:mm and an IANA zone such as Asia/Shanghai. Do not append a UTC offset to a local value. For lunar dates, see the second Zi Wei chart example. Use synthetic inputs in support requests.

## Responses and failures

On HTTP 200, read `requestId`, `engine`, `mode` and `result`. CHART includes chart, sections and professional. STUDY includes sections. Do not infer a value from a missing or unknown field. HTTP failures raise OrbitYaoError in both clients. Inspect status, code, request_id / requestId and retry_after / retryAfter when available. Network failures may raise native exceptions.

| HTTP | Action |
| --- | --- |
| 400, 404, 405, 413, 415 | Check JSON structure, path, POST method, size and media type. |
| 401, 403 | Check key environment, revocation and account access. |
| 422 | Compare inputs with the matching schema and exact sandbox example. |
| 429 | Respect Retry-After if supplied. Check limits and avoid parallel retries. |
| 503 or timeout | Check usage before resubmitting. A timeout does not confirm whether a calculation completed. |

Clients do not follow redirects or retry automatically. Python uses a 20-second socket timeout and Node uses a 20-second abort signal.

## Verify offline

Run `python3 -B tests/check.py` and `node tests/check.mjs` from the repository root. Both use simulated transports, including for production URLs. They check the 26 v1 example requests in both environments and selected error handling. Run `python3 -B tests/profiles.py` and `node tests/profiles.mjs` for the new v2 contract and client behavior. They do not verify live availability or chart accuracy.

Report problems via [GitHub Issues](https://github.com/JackyLoveSunshine/orbityao/issues). Include the operation, runtime version, HTTP status and a minimal synthetic example. Remove keys, cookies, personal data and account details.
