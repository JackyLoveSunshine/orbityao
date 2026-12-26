# From a fixed example to a chart card

Use the [chart card CLI](examples/chart-card.mjs) from the checkout root with Node.js 20+.
It takes one chart ID, extracts the input, checks the reply, formats a result and handles errors.
Choose bazi, ziwei, qimen, meihua, liuren or liuyao.

```sh
node examples/chart-card.mjs bazi
```

Expected output, with **no network, key or local calculation**:

```text
bazi (offline snapshot)
辛巳 · 庚寅 · 丁卯 · 甲辰
4 sections / 11 professional tables
```

To switch to a **live** sandbox call, enable developer access in the
[console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console).
Select sandbox, API v1 and the matching engine's chart operation. Supply the scoped
key as ORBITYAO_SANDBOX_KEY through your server's secret store. Never paste a key
into source, command arguments, a browser client or an issue. The next command makes
one request against your sandbox quota and uses the same synthetic input.

```sh
node examples/chart-card.mjs bazi --sandbox
```

The card never switches to production. Custom inputs require a production key, the
matching operation and available credits. See [access and limits](ACCESS.md).
For Python use the [live chart script](examples/chart.py) with PYTHONPATH=sdk/python or [offline loader](examples/demo.py).

## Compare two Zi Wei charts

A calendar switcher can keep the same chart view for both kinds of input. Run
[this Python 3.10+ example](examples/compare_ziwei.py) from the checkout root.

```sh
python3 -B -m examples.compare_ziwei
```

```text
12 matching palaces (offline) | No main stars: WEI, YOU
```

The example reads [Gregorian](samples/ziwei.json) and [lunar](samples/ziwei_lunar.json)
snapshots, checks the life palace, body palace and bureau, then matches palaces by
branch even if their order differs. A repeated or missing branch or a differing
palace fails the comparison. An empty list of main stars is valid. Keep the time
tables separate because they depend on the input format. This checks one saved
pair without converting dates or contacting the service.

## Reading a successful response

Read the envelope's apiVersion, engine and mode first. In v2, profile.id and
profile.version specify the convention applied. A requestId beginning with
offline- in the sample set is synthetic. A chart has result.chart, sections and
professional tables under result. A study has result.sections and a tool ID.
Tables have a title and an ordered list of string rows. Treat titles and column order
as display data, not stable machine identifiers. Preserve alternatives, UNKNOWN,
未定 (undetermined) and — (not applicable or absent). Never convert them to zero.

| Engine | Fields in result.chart | Interpretation for an application |
| --- | --- | --- |
| BaZi | year, month, day, hour | Four pillars, in that order. Each pair combines a heavenly stem (天干) and earthly branch (地支). 丁卯 is the day pillar in the example. |
| Zi Wei Dou Shu | ming, shen, bureau, palaces | Branches of the life and body palaces, a numeric phase bureau, then 12 palace records. Match by branch. An empty stars list means no main stars listed there. |
| Qi Men Dun Jia | dun, ju, palaces | Yin/Yang orientation, layout number and nine numbered palaces. Earth/heaven stems, stars, doors and deities are separate layers. Center fields can be null. For paired stars or heaven stems, render both star/carriedStem records. |
| Mei Hua Yi Shu | original, changed, movingLine | Each hexagram has a name and six lines. Line 1 is the bottom. A moving line of 6 means the top line changes. |
| Da Liu Ren | lessons, transmissions | Four lower/upper pairs followed by candidate sequences of initial, middle and final branches. Preserve every candidate. |
| Liu Yao | original, changed, movingLines | Provide month and day together or omit both. Input rawLinesBottomUp uses 6, 7, 8 or 9 from bottom to top. Output hexagram lines are binary (0 yin, 1 yang). Positions are one-based. A static chart can have null changed. |

Branch codes in sequence: ZI 子, CHOU 丑, YIN 寅, MAO 卯, CHEN 辰, SI 巳, WU 午,
WEI 未, SHEN 申, YOU 酉, XU 戌, HAI 亥. A branch named YIN is different from
the Yin orientation in a Qi Men chart. Local date/time uses YYYY-MM-DDTHH:mm
with an IANA zone. Where supported, query is a separate local time for the chart's time layers.

## TypeScript

The live client infers the response from the chart engine. To check a standard chart
input at declaration time, use TypeScript 4.9+ and `satisfies`:

```ts
import {OrbitYao, type ChartInputs} from './sdk/node/index.mjs'
const input = {rawLinesBottomUp: [7,8,9,6,7,8]} satisfies ChartInputs['liuyao']
const render = async (client: OrbitYao) => {
  const {result} = await client.calculate('liuyao', input)
  return result.chart.changed?.name ?? 'Static chart'
}
```

For v2's ziwei.software.v1 and qimen.qin-chart.v1 inputs use ZiweiSoftwareInput and
QimenQinChartInput. The broad calculate input remains compatible with existing JS
objects and study tools. Static types do not validate dates, profiles, ranges or
untrusted JSON. Consult [v1](openapi/orbityao.json) and [v2](openapi/orbityao-v2.json)
for the complete operation schemas.

## Errors

Both SDKs throw OrbitYaoError for HTTP failures. Use status and code for diagnostics.
A missing local key fails before HTTP. Never log complete requests, keys or personal inputs.

| HTTP and code | Action |
| --- | --- |
| 400 INVALID_REQUEST | Check the envelope, version and mode. |
| 401 UNAUTHENTICATED | Verify the server secret, environment and key expiry. |
| 403 FORBIDDEN | Check the permitted version, operation and account access. |
| 404 NOT_FOUND or 405 METHOD_NOT_ALLOWED | Check the path and use POST. |
| 413 BODY_TOO_LARGE or 415 UNSUPPORTED_MEDIA_TYPE | Send a smaller, plain JSON request. |
| 422 INVALID_INPUT | Check input shape, calendar, profile and exact sandbox example. |
| 429 RATE_LIMITED | Check quotas and respect Retry-After when provided. |
| 503 UNAVAILABLE, timeout or client INVALID_RESPONSE | Check usage before retrying. A missing or unexpected reply does not prove that the request was never processed. |

## Install a published client

[npm](https://www.npmjs.com/package/orbityao/v/0.4.1) · [PyPI](https://pypi.org/project/orbityao/0.4.1/)

- Node.js 20+ — `npm install orbityao@0.4.1`
- Python 3.10+ — `python -m pip install orbityao==0.4.1`

For offline demos, follow the [source guide](README.md#try-all-34-examples-offline).

## Local package checks

To test the packages, use Bash from a disposable checkout with Node.js 20+, npm,
Python 3.10+, pip, venv and setuptools 77+ already available. Choose one block.
Each installs a local archive into a fresh directory and checks the import without a key.

```bash
(
  set -eu
  work=$(mktemp -d)
  npm pack ./sdk --offline --ignore-scripts --pack-destination "$work"
  cd "$work"
  npm install --offline --ignore-scripts --no-audit --no-fund ./orbityao-0.4.1.tgz
  node --input-type=module -e "import {OrbitYao} from 'orbityao'; console.log(OrbitYao.name)"
)
```

```bash
(
  set -eu
  work=$(mktemp -d)
  python3 -m pip wheel ./sdk --no-index --no-build-isolation --no-deps -w "$work"
  cd "$work"
  python3 -m venv env
  env/bin/python -m pip install --no-index --no-deps ./orbityao-0.4.1-*.whl
  env/bin/python -I -c "from orbityao import OrbitYao; print(OrbitYao.__name__)"
)
```

Expect `OrbitYao` in either case. The [package README](sdk/README.md) shows how
to send a live request using an installed client.

## FAQ

**Why can't I import the demo after installation?** Both MIT packages contain the
live client only. Use the checkout for snapshots, demo loaders, OpenAPI and the
[local MCP server](mcp/README.md).

**Can my frontend call the SDK directly?** Keep keys and calls on your server.
Send only the chart fields your view needs to the browser.

**Why does the offline result stay the same?** The demos replay saved responses.
Sandbox accepts exact examples. For custom inputs, review [production access and limits](ACCESS.md).

**Why does a working BaZi key fail for another example?** A key is scoped to an
environment and one versioned operation. Check the version and operation before
using a different engine or study. See [errors](#errors) for status codes.

**Should I retry after a timeout?** Check usage in the console first. A request
may have completed. Avoid automatic retries and keep secrets out of support reports.
