# OrbitYao 排盘 SDK

[English](README.md) · [繁體中文](README.zh-TW.md) · [在线排盘](https://orbityao-internal-s.tiboresetradar.workers.dev/) · [开发者控制台](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console)

从你的服务端调用八字、紫微斗数、奇门遁甲、梅花易数、大六壬、六爻，获取结构化 JSON。计算由云端完成。Python 和 Node.js 客户端均无第三方运行依赖，包含 TypeScript 类型声明。

## 免注册、免密钥体验 26 组样例

下载仓库后，在根目录任选 Python 3.10+ 或 Node.js 20+ 运行。无需联网，不扣额度。也可以直接打开[八字完整结果](samples/bazi.json)。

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

## 第一次调用

1. 在网站登录并开通开发者服务，在控制台创建测试密钥，检查剩余额度。
2. 下载仓库，在根目录打开 Bash，用以下命令安全输入密钥。输入时不会显示字符。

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

结束后运行 `unset ORBITYAO_SANDBOX_KEY`。密钥只能保存在服务端，不要放入浏览器、仓库、截图或日志。泄露后立即撤销。

## 接入自己的应用

将 [Python 模块](sdk/python/orbityao.py) 放在应用旁，或保留 [Node 目录](sdk/node) 及类型声明。无需安装同名第三方包。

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

- 测试环境仅接受[原样示例](EXAMPLES.md)，共 25 个接口、26 组输入，紫微含公历和农历。SDK 只传 input 内的对象。
- 自定义输入需用正式密钥 `ORBITYAO_API_KEY`，并指定 `OrbitYao(environment="production")` 或 `new OrbitYao({environment:'production'})`。正式调用会消耗额度，限额以控制台为准。
- 直接用 HTTP 时按 [OpenAPI](openapi/orbityao.json) 中对应的服务器地址和路径发送 POST，使用 Bearer 认证与 JSON，包含 apiVersion、mode、input。不要附带浏览器 Cookie。时间用本地年月日和时分，时区单独填写，例如 Asia/Shanghai。
- 成功时读取 result。主盘有 chart、sections、professional，研习有 sections。保留未知值。异常时查 OrbitYaoError 的 status 和 code。401/403 检查密钥与权限，422 对照输入，429 等待限流解除，503 或超时先核实额度再决定是否重试。客户端不自动重试或跟随跳转。
- 离线验证运行 `python3 -B tests/check.py` 和 `node tests/check.mjs`，不访问线上。反馈问题仅提供虚构样例、运行环境及错误码，不要提交个人信息。
