# Sandbox inputs · 测试输入 · 測試輸入

Use the exact input with the SDK. For raw HTTP wrap it as shown in the [v1 API specification](openapi/orbityao.json) or [v2 specification](openapi/orbityao-v2.json).

## bazi_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/bazi.json) · ID `bazi`

`POST /developer/v1/engines/bazi/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "sex": "MALE",
  "query": "2024-01-02T07:15"
}
```

## ziwei_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/ziwei.json) · ID `ziwei`

`POST /developer/v1/engines/ziwei/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "sex": "FEMALE"
}
```

## ziwei_chart lunar

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/ziwei_lunar.json) · ID `ziwei_lunar`

`POST /developer/v1/engines/ziwei/calculations`

```json
{
  "birthYearGanzhi": "辛巳",
  "originalMonth": 2,
  "birthDay": 11,
  "isLeapMonth": false,
  "hourBranch": "CHEN",
  "sexForRule": "FEMALE"
}
```

## ziwei_stars standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/ziwei_stars.json) · ID `ziwei_stars`

`POST /developer/v1/engines/ziwei/studies/stars`

```json
{
  "birthYearGanzhi": "辛巳",
  "originalMonth": 2,
  "birthDay": 11,
  "isLeapMonth": false,
  "hourBranch": "CHEN",
  "sexForRule": "FEMALE",
  "year": "甲辰",
  "fire": "A",
  "age": 24,
  "month": 1,
  "ordinal": 2,
  "branch": "CHEN"
}
```

## ziwei_fly standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/ziwei_fly.json) · ID `ziwei_fly`

`POST /developer/v1/engines/ziwei/studies/fly`

```json
{
  "birthYearGanzhi": "辛巳",
  "originalMonth": 2,
  "birthDay": 11,
  "isLeapMonth": false,
  "hourBranch": "CHEN",
  "sexForRule": "FEMALE",
  "year": "甲辰",
  "anchor": "YIN",
  "query": "2024-01-02T07:15",
  "zone": "Asia/Shanghai"
}
```

## ziwei_software standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/ziwei_software.json) · ID `ziwei_software`

`POST /developer/v1/engines/ziwei/studies/software`

```json
{
  "clock": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "sex": "MALE",
  "query": "2024-01-02T07:15"
}
```

## qimen_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/qimen.json) · ID `qimen`

`POST /developer/v1/engines/qimen/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```

## qimen_qin standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/qimen_qin.json) · ID `qimen_qin`

`POST /developer/v1/engines/qimen/studies/qin`

```json
{
  "clock": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "table": "A",
  "month": 2
}
```

## qimen_cycle standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/qimen_cycle.json) · ID `qimen_cycle`

`POST /developer/v1/engines/qimen/studies/cycle`

```json
{
  "table": "A",
  "start": "2024-01-01",
  "end": "2024-03-01",
  "date": "2024-01-01",
  "term": 0,
  "first": "甲子",
  "day": "甲子",
  "hour": "甲子"
}
```

## meihua_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/meihua.json) · ID `meihua`

`POST /developer/v1/engines/meihua/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```

## meihua_count standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/meihua_count.json) · ID `meihua_count`

`POST /developer/v1/engines/meihua/studies/count`

```json
{
  "count": 5,
  "branch": "WU"
}
```

## meihua_tone standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/meihua_tone.json) · ID `meihua_tone`

`POST /developer/v1/engines/meihua/studies/tone`

```json
{
  "tone": [
    1,
    4,
    3,
    3,
    1,
    1
  ]
}
```

## meihua_knife standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/meihua_knife.json) · ID `meihua_knife`

`POST /developer/v1/engines/meihua/studies/knife`

```json
{
  "cun": 9,
  "fen": 5
}
```

## meihua_ox standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/meihua_ox.json) · ID `meihua_ox`

`POST /developer/v1/engines/meihua/studies/ox`

```json
{
  "day": "癸卯",
  "direction": "KAN",
  "branch": "WU"
}
```

## liuren_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuren.json) · ID `liuren`

`POST /developer/v1/engines/liuren/calculations`

```json
{
  "dayGanzhi": "丙寅",
  "hourBranch": "CHOU",
  "monthGeneralBranch": "YIN",
  "light": "NIGHT"
}
```

## liuren_book standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuren_book.json) · ID `liuren_book`

`POST /developer/v1/engines/liuren/studies/book`

```json
{
  "dayGanzhi": "丙寅",
  "hourBranch": "CHOU",
  "monthGeneralBranch": "YIN",
  "light": "NIGHT",
  "month": 1,
  "year": "甲辰"
}
```

## liuren_clock standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuren_clock.json) · ID `liuren_clock`

`POST /developer/v1/engines/liuren/studies/clock`

```json
{
  "clock": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "month": 2,
  "year": "辛巳"
}
```

## liuyao_chart standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao.json) · ID `liuyao`

`POST /developer/v1/engines/liuyao/calculations`

```json
{
  "rawLinesBottomUp": [
    7,
    8,
    9,
    6,
    7,
    8
  ]
}
```

## liuyao_count standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_count.json) · ID `liuyao_count`

`POST /developer/v1/engines/liuyao/studies/count`

```json
{
  "count": 5,
  "branch": "WU"
}
```

## liuyao_tone standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_tone.json) · ID `liuyao_tone`

`POST /developer/v1/engines/liuyao/studies/tone`

```json
{
  "tone": [
    1,
    4,
    3,
    3,
    1,
    1
  ]
}
```

## liuyao_knife standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_knife.json) · ID `liuyao_knife`

`POST /developer/v1/engines/liuyao/studies/knife`

```json
{
  "cun": 9,
  "fen": 5
}
```

## liuyao_ox standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_ox.json) · ID `liuyao_ox`

`POST /developer/v1/engines/liuyao/studies/ox`

```json
{
  "day": "癸卯",
  "direction": "KAN",
  "branch": "WU"
}
```

## liuyao_coins standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_coins.json) · ID `liuyao_coins`

`POST /developer/v1/engines/liuyao/studies/coins`

```json
{
  "toss": [
    0,
    1,
    2,
    3,
    0,
    1
  ]
}
```

## liuyao_coins2 standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_coins2.json) · ID `liuyao_coins2`

`POST /developer/v1/engines/liuyao/studies/coins2`

```json
{
  "toss": [
    0,
    1,
    2,
    3,
    0,
    1
  ]
}
```

## liuyao_stalk standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_stalk.json) · ID `liuyao_stalk`

`POST /developer/v1/engines/liuyao/studies/stalk`

```json
{
  "stalk": [
    24,
    28,
    32,
    36,
    28,
    32
  ]
}
```

## liuyao_castTime standard

[Offline JSON · 完整请求和结果 · 完整請求與結果](samples/liuyao_castTime.json) · ID `liuyao_castTime`

`POST /developer/v1/engines/liuyao/studies/castTime`

```json
{
  "clock": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```

## Explicit API v2 profiles · 明确计算口径 · 明確計算口徑

V2 uses the same operation paths with `/v2/` instead of `/v1/`. The request `profile` is optional for standard calculation and required when selecting another convention. For online sandbox use an exact example and a key scoped to the v2 path after the server update. These eight additional offline pairs are fixed release-candidate outputs.

| Offline ID | Profile ID | Convention · 口径 · 口徑 |
| --- | --- | --- |
| [bazi_zichu_v2](samples/bazi_zichu_v2.json) | `bazi.zichu.v1` | Zi-hour day boundary (23:00) · 子初换日 · 子初換日 |
| [bazi_common_v2](samples/bazi_common_v2.json) | `bazi.common.v1` | Common hidden stems, life palace and minute-based luck; precise solar terms and midnight day boundary · 通行藏干、命宫与分钟起运 · 通行藏干、命宮與分鐘起運 |
| [ziwei_software_v2](samples/ziwei_software_v2.json) | `ziwei.software.v1` | Software-compatible chart; Gregorian birth and query time, sex; birth year at most 2026, both local UTC offsets +08:00 · 软件兼容版 · 軟體相容版 |
| [qimen_qin_chart_v2](samples/qimen_qin_chart_v2.json) | `qimen.qin-chart.v1` | Independent rotating chart; explicitly choose table A/B and month ordinal 1–12 · 独立转盘拆补 · 獨立轉盤拆補 |

| [bazi_common_calendar_v2](samples/bazi_common_calendar_v2.json) | `bazi.common-calendar.v1` | Common calendar convention · 通行历法口径 · 通行曆法口徑 |
| [qimen_zichu_v2](samples/qimen_zichu_v2.json) | `qimen.zichu.v1` | Zi-hour day boundary (23:00) · 子初换日 · 子初換日 |
| [qimen_common_rotating_v2](samples/qimen_common_rotating_v2.json) | `qimen.common-rotating.v1` | Common rotating chart · 通行转盘 · 通行轉盤 |
| [liuren_branch_depth_v2](samples/liuren_branch_depth_v2.json) | `liuren.branch-depth.v1` | Branch-depth convention with explicit day stem and branch, hour branch, month general and day/night · 支位涉害口径 · 支位涉害口徑 |

For the complete fixed request and response, open the JSON of the desired pair. The v2 contract also lists standard chart and study examples. No algorithm source or internal research citations are included.
