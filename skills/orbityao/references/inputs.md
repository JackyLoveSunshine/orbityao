# Chart input guide · SDK 0.4.1

Use the connected tool schema as the contract. A tool accepts one CHART body. STUDY operations belong to the SDK. For example, do not send coin toss strings to the six-line chart tool.

- Standard chart defaults to v1 without profile unless the requested version is v2. On v2 omit profile for standard or use a supported exact ID. Never silently change the version to fit an available key.
- Civil time uses local YYYY-MM-DDTHH:mm and an IANA zone such as Asia/Shanghai. Confirm ambiguous dates, daylight-saving folds, missing local times and ambiguous locations. If the contract cannot represent the requested instant, stop. Do not infer a zone from language. Use birth time for a personal natal chart. BaZi CHART accepts civil input only. Do not send lunar dates as civil dates.
- BaZi optionally accepts sex (MALE or FEMALE) and a separate query local time. Zi Wei civil input requires sex. For lunar Zi Wei use only birthYearGanzhi (e.g. 辛巳), originalMonth, birthDay, isLeapMonth (boolean), hourBranch and sexForRule. Ask for missing leap status. Never mix both forms.
- Branches 子丑寅卯辰巳午未申酉戌亥 map in order to ZI CHOU YIN MAO CHEN SI WU WEI SHEN YOU XU HAI. Da Liu Ren requires a Chinese day pair, hour branch and month general (月将, distinct from 月支). Optional light is DAY or NIGHT. Do not derive those inputs from an unsupported timestamp.
- Liu Yao needs exactly six integers from 6 through 9, bottom first. Confirm order if unclear. Reverse explicit top-first input once and show the normalized order. Optional month branch and day pair travel together. Use target only on explicit request and check its enum. Do not invent a moving line for a static chart.

## Explicit v2 choices

| Engine | Additional profiles | Extra requirements |
| --- | --- | --- |
| BaZi | bazi.zichu.v1, bazi.common.v1, bazi.common-calendar.v1 | distinguish 子初, common and common-calendar |
| Zi Wei | ziwei.software.v1 | civil form plus query |
| Qi Men | qimen.zichu.v1, qimen.common-rotating.v1, qimen.qin-chart.v1 | Qin chart needs table and month as well as local and zone |
| Da Liu Ren | liuren.branch-depth.v1 | standard inputs |

Mei Hua and Liu Yao expose standard charts only in this version. For “match another app”, ask for the relevant setting or an existing result. Show only applicable options and do not assume a vendor maps to one profile. Preserve empty star arrays and unassigned center-palace fields. Explain what the chart records without a fortune reading.
