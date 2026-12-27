# OrbitYao 排盤 SDK

[English](README.md) · [简体中文](README.zh-CN.md) · [線上排盤](https://orbityao-internal-s.tiboresetradar.workers.dev/zh-hant/) · [開發者控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)

## AI 助理 · OrbitYao 官方 Skill

[官方 Skill](skills/orbityao/SKILL.md) 支援八字、紫微斗數、奇門遁甲、梅花易數、大六壬和六爻。下載本儲存庫一次，用 Node.js 20+ 即可離線查看 15 組固定命盤與卦例，無須註冊或金鑰。單獨安裝 npm、PyPI 套件不含 Skill。

```sh
git clone https://github.com/JackyLoveSunshine/orbityao.git
cd orbityao
node skills/orbityao/scripts/example.mjs --list
node skills/orbityao/scripts/example.mjs bazi
```

**辛巳 · 庚寅 · 丁卯 · 甲辰**

在儲存庫根目錄選擇下方一種安裝方式，重新啟動此專案的助理後試試 `用離線八字範例解釋四柱的順序。`

**Codex · macOS / Linux · `$orbityao`**

```sh
mkdir -p .agents/skills
test ! -e .agents/skills/orbityao && cp -R skills/orbityao .agents/skills/
```

**Claude Code · macOS / Linux · `/orbityao`**

```sh
mkdir -p .claude/skills
test ! -e .claude/skills/orbityao && cp -R skills/orbityao .claude/skills/
```

自訂輸入需另接 [MCP 服務](mcp/README.md)。沙盒僅接受固定範例。正式呼叫會將排盤參數傳送至 OrbitYao，可能消耗額度。請透過宿主的安全設定注入對應權限的金鑰，逐次確認呼叫，切勿將金鑰貼入對話。

安裝指令會略過既有副本。更新儲存庫後，請先比較差異再更新安裝目錄。加上 `--full` 可查看完整固定回應。在其他專案使用時，將本儲存庫根目錄作為第二個參數傳入。

```sh
node skills/orbityao/scripts/example.mjs ziwei_lunar --full
node tests/skill.mjs
```

## SDK

[執行完整卡片範例、六盤英文字段說明、型別、錯誤處理與本機打包（英文）](INTEGRATION.md)

[本機安裝](INTEGRATION.md#local-package-checks) · [常見問題](INTEGRATION.md#faq) · [用 Python 比對紫微兩種曆法](INTEGRATION.md#compare-two-zi-wei-charts)

**SDK 0.4.1** · 下載原始碼後，執行 `python3 -B -m examples.compare_ziwei` 可離線比對十二宮，執行 `node examples/chart-card.mjs bazi` 可產生八字卡片。

[npm](https://www.npmjs.com/package/orbityao/v/0.4.1) · [PyPI](https://pypi.org/project/orbityao/0.4.1/)

- Node.js 20+ — `npm install orbityao@0.4.1`
- Python 3.10+ — `python -m pip install orbityao==0.4.1`

安裝後可用 `import { OrbitYao } from 'orbityao'`（Node.js）或 `from orbityao import OrbitYao`（Python）匯入。使用相對路徑的範例需要下載原始碼。

[MCP 服務（英文）](mcp/README.md) 預設使用沙盒，實際呼叫需具備對應權限的金鑰。服務獨立於 MIT 用戶端套件。

從伺服器呼叫八字、紫微斗數、奇門遁甲、梅花易數、大六壬及六爻，取得結構化 JSON。排盤由雲端完成。Python 和 Node.js 用戶端不需額外套件，附 TypeScript 型別宣告。

可用於排盤應用、AI 工具整合及研究比對。[用戶端 MIT 授權](sdk/LICENSE) · [用量、隱私與支援](ACCESS.md) · [方案](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#plans)

## 免註冊、免金鑰體驗 34 組範例

首次下載請執行下方 Git 指令，已有專案可直接進入根目錄。選用 Python 3.10+ 或 Node.js 20+ 執行。無需連網，不扣額度。也可以直接開啟[八字完整結果](samples/bazi.json)。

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

僅 `sdk/` 下的用戶端程式與型別宣告適用 [MIT 授權](sdk/LICENSE)，可商用，複製時保留授權和著作權聲明。範例供本機體驗和整合測試，資料集、介面規格、線上服務和核心演算法不在此授權內。

免費公測僅開放 Free，付費方案僅供預覽。沙盒每日最多 100 次。正式呼叫首次贈送 100 次，每日最多用 20 次，餘額不隨每日上限重置。前 100 名另贈 500 次，分批入帳。兩環境合計每分鐘最多 6 次，受共用容量與安全限制。每日 UTC 零時重置上限。金鑰限單一環境和介面，24 小時有效。[控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)可查餘額和撤銷金鑰。

線上呼叫會傳送輸入與金鑰。網站隱私設定見[首頁](https://orbityao-internal-s.tiboresetradar.workers.dev/zh-hant/)的「回饋與隱私設定」。[公開回報](https://github.com/JackyLoveSunshine/orbityao/issues)請使用模擬資料，勿貼金鑰或個人資料。[使用說明](ACCESS.md)列明現行規則，不代替單獨的 API 商業協議或資料保留政策。

[範例清單](snapshot.json)記錄發布版本與檔案摘要，執行 `python3 -B tests/snapshot.py` 驗證。八字範例中兩行立春分別表示年界和當月起點。奇門中宮四個空值表示不適用，紫微主星為空也可成立，候選和未定值請原樣保留。

## 第一次線上沙盒呼叫

1. 註冊或登入，在[控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)開通開發者服務。環境選 **測試**，介面選 **四柱八字 · 主盤**（沒有 v2 後綴）。確認路徑為 `/sandbox/developer/v1/engines/bazi/calculations`，建立一把金鑰並記下「今日測試可用」次數。
2. 在專案根目錄開啟 Bash，輸入以下指令。輸入金鑰時不會顯示字元。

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

成功時應看到 `bazi`、線上請求編號和 `year`、`month`、`day`、`hour` 四個欄位名稱。回控制台核對沙盒用量增加一次，撤銷測試金鑰。沒收到回應時先核對用量再決定是否重試。

使用後執行 `unset ORBITYAO_SANDBOX_KEY`。金鑰只放在伺服器端，不要放進瀏覽器、儲存庫、截圖或日誌。若外洩請立即撤銷。

## 整合應用程式

將 [Python 模組](sdk/python/orbityao.py) 放在程式旁，或保留 [Node 目錄](sdk/node) 和型別宣告。無需安裝其他同名套件。

下列程式會送出實際請求，每個介面需使用對應金鑰。執行 Python v2 範例時請保留原始碼目錄，設定 `PYTHONPATH=sdk/python`。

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

- 測試環境僅接受[原樣範例](EXAMPLES.md)，每個 API 版本共 25 個介面；v1 有 26 組固定輸入，v2 有 34 組固定輸入（新增八種口徑）。
- 自訂輸入需設定正式金鑰 `ORBITYAO_API_KEY`，並指定 `OrbitYao(environment="production")` 或 `new OrbitYao({environment:'production'})`。正式呼叫會消耗額度，限制以控制台為準。
- 直接使用 HTTP 時，按 [v1 OpenAPI](openapi/orbityao.json) 或 [v2 OpenAPI](openapi/orbityao-v2.json) 的伺服器網址與路徑送出 POST，使用 Bearer 認證和 JSON，包含 apiVersion、mode、input；v2 可選 profile。請勿附帶瀏覽器 Cookie。時間填寫當地日期與時分，時區另填，例如 Asia/Shanghai。
- 成功時讀取 result。主盤有 chart、sections、professional，研習有 sections。保留未知值。失敗時查看 OrbitYaoError 的 status 與 code。401/403 查金鑰及權限，422 核對輸入，429 等待限流解除，503 或逾時先核對額度再決定是否重試。用戶端不會自動重試或跟隨重新導向。
- 離線驗證請執行 `python3 -B tests/check.py` 及 `node tests/check.mjs`，不連線至服務。回報問題時只提供虛構範例、執行環境與錯誤碼，請勿提交個人資料。

## API v2 計算口徑

SDK 預設使用 v1 及標準口徑。在控制台為對應 v2 介面建立獨立金鑰；v1 介面金鑰不能跨版本使用。回傳的 `profile.id` 和 `profile.version` 標識所選口徑，標準口徑可省略 profile。現有額度及防刷策略繼續適用。

```python
from orbityao import OrbitYao
from orbityao_demo import demo
request = demo("bazi_common_v2")["request"]
reply = OrbitYao(api_version="v2").calculate("bazi", request["input"], profile=request["profile"])
print(reply["profile"])
```

```js
import { OrbitYao } from './sdk/node/index.mjs'
import { demo } from './sdk/node/demo.mjs'
const {request} = demo('qimen_qin_chart_v2')
const reply = await new OrbitYao({apiVersion:'v2'}).calculate('qimen', request.input, 'chart', {profile:request.profile})
console.log(reply.profile)
```

以上為精確沙盒輸入，自訂輸入須使用正式環境對應 v2 介面金鑰。八組明確口徑離線範例是本機發布候選的固定結果，可直接回放，不需金鑰或額度，線上可用性須另行驗收。見[口徑和範例](EXAMPLES.md)、[v2 介面規格](openapi/orbityao-v2.json)。本機新增口徑檢查：`python3 -B tests/profiles.py`、`node tests/profiles.mjs`。
