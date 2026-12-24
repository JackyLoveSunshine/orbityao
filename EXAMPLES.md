# Sandbox inputs · 测试输入 · 測試輸入

Use the exact input with the SDK. For raw HTTP wrap it as shown in the [API specification](openapi/orbityao.json).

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
