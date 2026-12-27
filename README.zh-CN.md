# OrbitYao 排盘 SDK

[English](README.md) · [繁體中文](README.zh-TW.md) · [在线排盘](https://orbityao-internal-s.tiboresetradar.workers.dev/) · [开发者控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)

## [OrbitYao Skill v0.1.1](skills/orbityao/SKILL.md) · 用 AI 助手看六种排盘

先看下方八字固定示例，免注册、免密钥、免安装。想排自己的盘又不想配置 API，可以直接[打开网站](https://orbityao-internal-s.tiboresetradar.workers.dev/)。

| 年柱 | 月柱 | 日柱 | 时柱 |
| :---: | :---: | :---: | :---: |
| 辛巳 | 庚寅 | **丁卯** | 甲辰 |

这张盘的日干是丁。可追问“为什么十二运有两组？”第一张表逐干计算，第二张表按五行分组。[查看两组对照](ACCESS.md#two-bazi-stage-tables)

用 Node.js 20+ 在源码目录离线读取 15 组固定主盘，支持八字、紫微斗数、奇门遁甲、梅花易数、大六壬和六爻。其余 19 组是 SDK 研习示例。单独安装 npm 或 PyPI 包不包含 Skill。

```sh
git clone --depth 1 --branch skill-v0.1.1 https://github.com/JackyLoveSunshine/orbityao.git
cd orbityao
node skills/orbityao/scripts/example.mjs bazi
node skills/orbityao/scripts/example.mjs --list
```

**安装到当前项目，任选一条**

```sh
node skills/install.mjs codex
node skills/install.mjs claude
```

请从新版仓库目录运行。旧版安装失败留下的空目录可直接重新安装。已有内容与新版不同会原样保留。

重启助手并打开当前项目，试问“展示六爻离线样例，哪几爻动？”应为三、四爻。需要明确指定时，Codex 用 `$orbityao`，Claude Code 用 `/orbityao`。

| 方式 | 输入 | 免费公测条件 |
| --- | --- | --- |
| 离线 | 固定主盘 | 不调用排盘服务，不扣额度。AI 助手自身可能联网。 |
| 沙盒 | 固定请求 | 联网、专用密钥，每天最多 100 次 |
| 生产 | 自定义输入 | 联网、专用密钥，有余额时每天最多 20 次 |

真实参数会发送到 OrbitYao。请[配置 MCP](mcp/README.md) 并逐次确认，不在聊天里粘贴密钥。首次赠送的 100 点不会每天补充。两个在线环境合计每分钟最多 6 次，密钥 24 小时到期。[用量和数据处理](ACCESS.md#before-sending-personal-data)

发送个人数据前请核对目的地址。公测期间未承诺 API 数据删除期限，也未提供付费服务协议。

[安装、更新、Windows 与跨项目说明](SKILL-GUIDE.md) · [Skill MIT](skills/orbityao/LICENSE)

## SDK

[运行完整卡片示例、六盘英文字段说明、类型、错误处理与本地打包（英文）](INTEGRATION.md)

[本地安装](INTEGRATION.md#local-package-checks) · [常见问题](INTEGRATION.md#faq) · [用 Python 对照紫微两种历法](INTEGRATION.md#compare-two-zi-wei-charts)

**SDK 0.4.1** · 下载源码后，运行 `python3 -B -m examples.compare_ziwei` 可离线比对十二宫，运行 `node examples/chart-card.mjs bazi` 可生成八字卡片。

[npm](https://www.npmjs.com/package/orbityao/v/0.4.1) · [PyPI](https://pypi.org/project/orbityao/0.4.1/)

- Node.js 20+ — `npm install orbityao@0.4.1`
- Python 3.10+ — `python -m pip install orbityao==0.4.1`

安装后可用 `import { OrbitYao } from 'orbityao'`（Node.js）或 `from orbityao import OrbitYao`（Python）导入。使用相对路径的示例需要下载源码。

[MCP 服务（英文）](mcp/README.md) 默认使用沙盒，实时调用需匹配权限的密钥。服务独立于 MIT 客户端包。

从你的服务端调用八字、紫微斗数、奇门遁甲、梅花易数、大六壬、六爻，获取结构化 JSON。计算由云端完成。Python 和 Node.js 客户端均无第三方运行依赖，包含 TypeScript 类型声明。

可用于排盘应用、AI 工具接入和研究对照。[客户端 MIT 许可](sdk/LICENSE) · [用量、隐私与支持](ACCESS.md) · [套餐](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#plans)

## 免注册、免密钥体验 34 组样例

首次下载请执行下方 Git 命令，已有仓库可直接进入根目录。任选 Python 3.10+ 或 Node.js 20+ 运行。无需联网，不扣额度。也可以直接打开[八字完整结果](samples/bazi.json)。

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

把 `bazi` 换成[样例目录](EXAMPLES.md)里的任意 ID，例如紫微农历 `ziwei_lunar`、六爻时间起卦 `liuyao_castTime`。文件包含接口路径、固定的合成请求和完整沙盒响应快照。八字四柱应为辛巳、庚寅、丁卯、甲辰。主盘含详表和专业数据，研习返回对应的详表。`offline-` 开头的编号只用于标识本地样例。

```python
from sdk.python.orbityao_demo import demo
print(demo("bazi")["response"]["result"]["chart"])
```

```js
import { demo } from './sdk/node/demo.mjs'
console.log(demo('bazi').response.result.chart)
```

在仓库根目录运行 Python 片段，或把 JS 片段保存为根目录下的 .mjs 文件。保留 samples 目录。只接受固定 ID，修改 JSON 不会重新排盘。用 `python3 -B tests/demo.py` 和 `node tests/demo.mjs` 校验样例。下面的在线沙盒调用需要测试密钥，自定义输入需正式密钥。

[客户端许可](sdk/LICENSE) 适用于 `sdk/`，[Skill 许可](skills/orbityao/LICENSE) 单独适用于 `skills/orbityao/`。两者均采用 MIT，可商用，复制时保留许可和版权声明。样例供本地体验和接入测试，数据集、接口规范、在线服务和核心算法不在该许可内。这两份 MIT 许可均不包含安装程序 `skills/install.mjs`。

免费公测只开放 Free，付费档位仅供预览。沙盒每日最多 100 次。正式调用首次赠 100 次，每天最多用 20 次，余额不随每日上限重置。前 100 名另赠 500 次，分批到账。两环境合计每分钟最多 6 次，受共享容量和风控限制。每日 UTC 零点重置上限。密钥限一个环境、一个接口，24 小时有效。[控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)可查余额和撤销密钥。

在线调用会发送输入与密钥。网站隐私设置见[首页](https://orbityao-internal-s.tiboresetradar.workers.dev/)的“反馈与隐私设置”。[公开反馈](https://github.com/JackyLoveSunshine/orbityao/issues)请只用合成数据，勿贴密钥或个人信息。[使用说明](ACCESS.md)列明现行规则，不代替单独的 API 商业协议或数据保留政策。

[样例清单](snapshot.json)记录发布版本及文件摘要，运行 `python3 -B tests/snapshot.py` 校验。八字样例中两行立春分别表示年界和本月起点。奇门中宫四个空值表示不适用，紫微主星为空也可成立，候选和未定值请原样保留。

## 第一次在线沙盒调用

1. 注册或登录，在[控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)开通开发者服务。环境选 **测试**，接口选 **四柱八字 · 主盘**（无 v2 后缀）。确认路径为 `/sandbox/developer/v1/engines/bazi/calculations`，创建一把密钥并记下“今日测试可用”次数。
2. 在仓库根目录打开 Bash，用以下命令安全输入密钥。输入时不会显示字符。

```bash
read -rs -p 'Sandbox key: ' ORBITYAO_SANDBOX_KEY
echo
export ORBITYAO_SANDBOX_KEY
```

3. 选择一条命令。每条都会发送一次真实测试请求。Python 和 Node.js 输出引擎名、请求编号和主盘字段名。Java 和 curl 输出示例响应。

| 环境 | 命令 |
| --- | --- |
| Python 3.10+ | `PYTHONPATH=sdk/python python3 examples/chart.py` |
| Node.js 20+ | `node examples/chart.mjs` |
| JDK 17 | `java examples/Chart.java` |
| curl 7.76+ | `sh examples/chart.sh` |

成功时应看到 `bazi`、在线请求编号和 `year`、`month`、`day`、`hour` 四个字段名。回控制台核对沙盒用量增加一次，撤销测试密钥。没收到响应时先核用量再决定是否重试。

结束后运行 `unset ORBITYAO_SANDBOX_KEY`。密钥只能保存在服务端，不要放入浏览器、仓库、截图或日志。泄露后立即撤销。

## 接入自己的应用

将 [Python 模块](sdk/python/orbityao.py) 放在应用旁，或保留 [Node 目录](sdk/node) 及类型声明。无需安装同名第三方包。

下列代码会发送真实请求，每个接口需单独匹配密钥。运行 Python v2 样例时请保留源码目录，设置 `PYTHONPATH=sdk/python`。

```python
from orbityao import OrbitYao
reply = OrbitYao().calculate("qimen", {"local":"2001-03-05T08:00","zone":"Asia/Shanghai"})
print(reply["result"]["chart"].keys())
```

主盘省略工具名。研习功能用 Python 的第三个关键字参数 `tool="count"` 或 Node 的第三个参数，例如下面的梅花物数。

```js
import { OrbitYao } from './sdk/node/index.mjs'
const reply = await new OrbitYao().calculate('meihua', {count:5, branch:'WU'}, 'count')
console.log(reply.result.sections.length)
```

- 测试环境仅接受[原样示例](EXAMPLES.md)，每个 API 版本共 25 个接口；v1 有 26 组固定输入，v2 有 34 组固定输入（新增八种口径）。
- 自定义输入需用正式密钥 `ORBITYAO_API_KEY`，并指定 `OrbitYao(environment="production")` 或 `new OrbitYao({environment:'production'})`。正式调用会消耗额度，限额以控制台为准。
- 直接用 HTTP 时按 [v1 OpenAPI](openapi/orbityao.json) 或 [v2 OpenAPI](openapi/orbityao-v2.json) 中对应的服务器地址和路径发送 POST，使用 Bearer 认证与 JSON，包含 apiVersion、mode、input；v2 可选 profile。不要附带浏览器 Cookie。时间用本地年月日和时分，时区单独填写，例如 Asia/Shanghai。
- 成功时读取 result。主盘有 chart、sections、professional，研习有 sections。保留未知值。异常时查 OrbitYaoError 的 status 和 code。401/403 检查密钥与权限，422 对照输入，429 等待限流解除，503 或超时先核实额度再决定是否重试。客户端不自动重试或跟随跳转。
- 离线验证运行 `python3 -B tests/check.py` 和 `node tests/check.mjs`，不访问线上。反馈问题仅提供虚构样例、运行环境及错误码，不要提交个人信息。

## API v2 计算口径

SDK 默认使用 v1 及标准口径。在控制台为相应 v2 接口创建独立密钥；v1 接口密钥不能跨版本使用。返回的 `profile.id` 和 `profile.version` 标识所选口径，标准口径可省略 profile。现有额度及防刷策略继续适用。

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

以上为精确沙盒输入，自定义输入须使用正式环境相应 v2 接口密钥。八组明确口径离线样例是本地发布候选的固定结果，可直接回放，无需密钥或额度，线上可用性须另行验收。见[口径和样例](EXAMPLES.md)、[v2 接口规范](openapi/orbityao-v2.json)。本地新增口径检查：`python3 -B tests/profiles.py`、`node tests/profiles.mjs`。
