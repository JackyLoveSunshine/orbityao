# OrbitYao 排盤 SDK

[English](README.md) · [简体中文](README.zh-CN.md) · [線上排盤](https://orbityao-internal-s.tiboresetradar.workers.dev/zh-hant/) · [開發者控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)

從伺服器呼叫八字、紫微斗數、奇門遁甲、梅花易數、大六壬及六爻，取得結構化 JSON。排盤由雲端完成。Python 和 Node.js 用戶端不需額外套件，附 TypeScript 型別宣告。

## 免註冊、免金鑰體驗 26 組範例

下載專案後，在根目錄選用 Python 3.10+ 或 Node.js 20+ 執行。無需連網，不扣額度。也可以直接開啟[八字完整結果](samples/bazi.json)。

```bash
python3 examples/demo.py --list
python3 examples/demo.py bazi
```

```bash
node examples/demo.mjs --list
node examples/demo.mjs bazi
```

將 `bazi` 換成[範例目錄](EXAMPLES.md)中的任一 ID，例如紫微農曆 `ziwei_lunar`、六爻時間起卦 `liuyao_castTime`。檔案包含介面路徑、固定的模擬請求和完整沙盒回應快照。八字四柱應為辛巳、庚寅、丁卯、甲辰。主盤包含詳表和專業資料，研習回傳對應詳表。`offline-` 開頭的編號僅供識別本機範例。

```python
from sdk.python.orbityao_demo import demo
print(demo("bazi")["response"]["result"]["chart"])
```

```js
import { demo } from './sdk/node/demo.mjs'
console.log(demo('bazi').response.result.chart)
```

在專案根目錄執行 Python 片段，或將 JS 片段存成根目錄下的 .mjs 檔。保留 samples 目錄。只接受固定 ID，編輯 JSON 不會重新排盤。以 `python3 -B tests/demo.py` 和 `node tests/demo.mjs` 檢查範例。下方線上沙盒呼叫需要測試金鑰，自訂輸入需正式金鑰。

## 第一次呼叫

1. 登入網站並開通開發者服務，在控制台建立測試金鑰並查看剩餘額度。
2. 下載本專案，在根目錄開啟 Bash，輸入以下指令。輸入金鑰時不會顯示字元。

```bash
read -rs -p 'Sandbox key: ' ORBITYAO_SANDBOX_KEY
echo
export ORBITYAO_SANDBOX_KEY
```

3. 選一條指令，每條都會送出一次測試請求。Python 與 Node.js 顯示引擎名稱、請求編號與主盤欄位名稱。Java 與 curl 顯示範例回應。

| 環境 | 指令 |
| --- | --- |
| Python 3.10+ | `PYTHONPATH=sdk/python python3 examples/chart.py` |
| Node.js 20+ | `node examples/chart.mjs` |
| JDK 17 | `java examples/Chart.java` |
| curl 7.76+ | `sh examples/chart.sh` |

使用後執行 `unset ORBITYAO_SANDBOX_KEY`。金鑰只放在伺服器端，不要放進瀏覽器、儲存庫、截圖或日誌。若外洩請立即撤銷。

## 整合應用程式

將 [Python 模組](sdk/python/orbityao.py) 放在程式旁，或保留 [Node 目錄](sdk/node) 和型別宣告。無需安裝其他同名套件。

```python
from orbityao import OrbitYao
reply = OrbitYao().calculate("qimen", {"local":"2001-03-05T08:00","zone":"Asia/Shanghai"})
print(reply["result"]["chart"].keys())
```

主盤省略工具名稱。研習功能在 Python 使用關鍵字參數 `tool="count"`，Node 則使用第三個參數。以下以梅花物數為例。

```js
import { OrbitYao } from './sdk/node/index.mjs'
const reply = await new OrbitYao().calculate('meihua', {count:5, branch:'WU'}, 'count')
console.log(reply.result.sections.length)
```

- 測試環境僅接受[原樣範例](EXAMPLES.md)，共 25 個介面、26 組輸入，紫微包含國曆和農曆。SDK 只傳入 input 內的物件。
- 自訂輸入需設定正式金鑰 `ORBITYAO_API_KEY`，並指定 `OrbitYao(environment="production")` 或 `new OrbitYao({environment:'production'})`。正式呼叫會消耗額度，限制以控制台為準。
- 直接使用 HTTP 時，按 [OpenAPI](openapi/orbityao.json) 的伺服器網址與路徑送出 POST，使用 Bearer 認證和 JSON，包含 apiVersion、mode、input。請勿附帶瀏覽器 Cookie。時間填寫當地日期與時分，時區另填，例如 Asia/Shanghai。
- 成功時讀取 result。主盤有 chart、sections、professional，研習有 sections。保留未知值。失敗時查看 OrbitYaoError 的 status 與 code。401/403 查金鑰及權限，422 核對輸入，429 等待限流解除，503 或逾時先核對額度再決定是否重試。用戶端不會自動重試或跟隨重新導向。
- 離線驗證請執行 `python3 -B tests/check.py` 及 `node tests/check.mjs`，不連線至服務。回報問題時只提供虛構範例、執行環境與錯誤碼，請勿提交個人資料。
