# OrbitYao SDK and hosted API

## Client license

The [MIT license](sdk/LICENSE) applies to the Python and Node.js client code, offline loaders and TypeScript declarations under `sdk/`. You can integrate these files into commercial applications. Keep the copyright and permission notice with copies or substantial portions, including when copying just one module.

The license is scoped to that directory. It does not grant rights to the hosted engines, algorithms, brand, API access, or other repository content. Use the bundled requests, responses and examples to try the SDK and check integrations locally. No separate commercial redistribution license for the sample dataset or OpenAPI document is provided here. For a question about additional uses, open a [public issue](https://github.com/JackyLoveSunshine/orbityao/issues) without confidential information.

## Free beta

| Goal | What to do | Usage |
| --- | --- | --- |
| Build a chart view or prototype an AI tool | Load one of the [34 local pairs](EXAMPLES.md) | No registration, key, network or credits |
| Check authentication and response parsing | Sign in on the [website](https://orbityao-internal-s.tiboresetradar.workers.dev/en/), enable developer access in the [console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console), choose Sandbox and the exact operation | Fixed inputs only, up to 100 calls per UTC day |
| Calculate with your own inputs | Create a separate production key for the operation, use the production client and check the balance | 100 welcome credits once, up to 20 calls per UTC day while credits remain |

Both online environments share a maximum of six requests per minute on Free. Daily caps reset at 00:00 UTC. The welcome balance does not refill daily. The first 100 developers are eligible for 500 extra production credits in batches. Check the console for actual credits. Shared capacity and abuse controls may further limit access. Keys are scoped to one environment and versioned operation, expire after 24 hours and can be revoked early.

Only Free is available during this beta. Paid tiers on the [plans page](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#plans) are previews. These are current operating limits, not a paid service agreement or a guarantee of future prices, availability or support.

## Privacy and support

Offline demos read files locally. The online clients send your input and authorization header to OrbitYao over HTTPS. Keep keys on your server. Use synthetic data for tests. Before processing personal information check the applicable privacy and data handling requirements. The [chart website](https://orbityao-internal-s.tiboresetradar.workers.dev/en/) has a **Feedback & privacy** control for website settings. This guide does not provide a separate API data retention policy or commercial agreement.

For SDK bugs, [open an issue](https://github.com/JackyLoveSunshine/orbityao/issues) with a sample ID, runtime version, expected behavior and sanitized error code. Issues are public. Never post keys, cookies, personal chart inputs or account identifiers. Revoke an exposed key in the console immediately.

## Snapshot history and field guide

[Snapshot 2026-12-24.1](snapshot.json) records the first [published sample set](https://github.com/JackyLoveSunshine/orbityao/commit/31c55125f7ae55ba67dce9b694e453b5434915b4) for API v1. The date refers to publication. Individual calculation timestamps and engine build IDs were not recorded in these public pairs. All inputs are synthetic. The 7 chart and 19 study responses are saved sandbox results with synthetic request IDs. They do not attest to current availability or independently validate the underlying calculations.

The v0.3.0 additions are eight saved synthetic **local release-candidate** v2 responses. The v1 software study and v2 software chart snapshots also correct one display label (官符 to 官府). The other v1 snapshots and the v1 API contract are preserved; they are not a recording of live v2 service after deployment. No core implementation or internal research sources are contained in these samples.

Run `python3 -B tests/snapshot.py` from the checkout root to compare the SHA-256 digests of the specification and every JSON pair against the manifest. This detects local differences, not authenticity. For reproducible tests pin a Git commit. When updating snapshots, review the differences against the sandbox, bump the snapshot identifier and refresh the digests together. Preserve v1 response fields.

| Field or label | How to read it |
| --- | --- |
| `response.result.chart` | Structured chart fields for CHART. In BaZi, year, month, day and hour are the four pillars in that order. 日主 means day master, 五行 means five elements and 十神 means ten gods. |
| `sections`, `professional` | Display tables with a title and rows of strings. STUDY returns sections. Titles and column positions are display text. Prefer structured fields for program logic. |
| 节气交接 / 立春 | Solar term boundaries / Start of Spring. The first two rows in the BaZi sample mark the year boundary and the current month opening. They coincide in this chart. Keep both rows. Times marked UTC use UTC. |
| 奇门 / 中宫 | Qi Men center palace (5). Its four nulls for heaven stem, star, door and deity are inapplicable here. Preserve the earth stem. |
| 紫微 / 主星 | Zi Wei principal stars. An empty stars array can be valid even with auxiliary stars elsewhere in the tables. |
| 候选 / 未定 / UNKNOWN | Candidate or unresolved. Preserve alternatives and uncertainty. Do not convert an absent or unresolved value to zero or false. |

## Skill distribution

The [Skill license](skills/orbityao/LICENSE) applies only to files under `skills/orbityao/`. Commercial integration, modification and redistribution of those files are permitted under MIT with the copyright and permission notice retained. The separate SDK license remains unchanged. The installer `skills/install.mjs` is outside both MIT grants. This release grants no separate permission to redistribute the installer. Neither grant covers the sample dataset, OpenAPI documents, MCP server, hosted algorithms, brand rights, service access or commercial service commitments. [Installation and version guide](SKILL-GUIDE.md).

## Before sending personal data

Official chart pages · [English](https://orbityao-internal-s.tiboresetradar.workers.dev/en/) · [简体中文](https://orbityao-internal-s.tiboresetradar.workers.dev/) · [繁體中文](https://orbityao-internal-s.tiboresetradar.workers.dev/zh-hant/)

Check the full address before entering data. Use the [developer console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console) to manage keys. Never paste a key into a chart, a prompt or a feedback form.

The offline reader opens local files. An AI host can still process prompts and tool output under its own policies. Use synthetic data for evaluation. For a personal chart, confirm the fields and destination first. Do not include names, contact details or unrelated data. Online requests go to OrbitYao over HTTPS for authentication, risk checks, quota accounting and chart calculation. Sandbox is online too.

Operational records include key hashes and scope, usage references, quota and outcome data. The 24-hour key lifetime limits access. Expiry or revocation of a key does not erase those records. This beta does not promise a deletion interval for API data, automatic deletion of all request data, or a service-level commitment. Website analytics settings do not establish API retention. For a data-handling or deletion enquiry, use the website's Feedback control with a general question only. Never post identifiers or personal inputs in public issues. If a specific retention period or commercial agreement is required, resolve those terms before sending personal data. This Skill has no subscription checkout or automatic paid upgrade.

## Two BaZi stage tables

[Fixed example](samples/bazi.json) · 辛巳 / 庚寅 / 丁卯 / 甲辰

| Convention | Reference | Year | Month | Day | Hour |
| --- | --- | --- | --- | --- | --- |
| Individual stem 逐干 | Day stem 日干 | 帝旺 | 死 | 病 | 衰 |
| Element group 五行分组 | Day stem 日干 | 临官 | 长生 | 沐浴 | 冠带 |
| Individual stem 逐干 | Own stem 本柱自坐 | 死 | 绝 | 病 | 衰 |
| Element group 五行分组 | Own stem 本柱自坐 | 长生 | 绝 | 沐浴 | 衰 |

四柱详盘 distinguishes stems individually. 十二运 · 分组口径 groups them by element. 日干 compares the same day stem against each branch. 本柱自坐 uses the stem of each column. Keep both tables in this one response. They are not two different API profiles.
