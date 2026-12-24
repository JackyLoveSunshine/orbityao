# Sandbox inputs · 测试输入 · 測試輸入

Use the exact input with the SDK. For raw HTTP wrap it as shown in the [API specification](openapi/orbityao.json).

## bazi_chart standard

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

`POST /developer/v1/engines/ziwei/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai",
  "sex": "FEMALE"
}
```

## ziwei_chart lunar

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

`POST /developer/v1/engines/qimen/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```

## qimen_qin standard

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

`POST /developer/v1/engines/meihua/calculations`

```json
{
  "local": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```

## meihua_count standard

`POST /developer/v1/engines/meihua/studies/count`

```json
{
  "count": 5,
  "branch": "WU"
}
```

## meihua_tone standard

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

`POST /developer/v1/engines/meihua/studies/knife`

```json
{
  "cun": 9,
  "fen": 5
}
```

## meihua_ox standard

`POST /developer/v1/engines/meihua/studies/ox`

```json
{
  "day": "癸卯",
  "direction": "KAN",
  "branch": "WU"
}
```

## liuren_chart standard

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

`POST /developer/v1/engines/liuyao/studies/count`

```json
{
  "count": 5,
  "branch": "WU"
}
```

## liuyao_tone standard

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

`POST /developer/v1/engines/liuyao/studies/knife`

```json
{
  "cun": 9,
  "fen": 5
}
```

## liuyao_ox standard

`POST /developer/v1/engines/liuyao/studies/ox`

```json
{
  "day": "癸卯",
  "direction": "KAN",
  "branch": "WU"
}
```

## liuyao_coins standard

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

`POST /developer/v1/engines/liuyao/studies/castTime`

```json
{
  "clock": "2001-03-05T08:00",
  "zone": "Asia/Shanghai"
}
```
