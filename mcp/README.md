# OrbitYao for MCP hosts

This local server connects an MCP host to six chart operations using the existing [Node client](../sdk/node/index.mjs). It speaks newline-delimited JSON-RPC over standard input and output. It opens no listening port. Node.js 20+ and a checkout of this repository are sufficient. Keep the sibling `sdk/` and `openapi/` directories in place. No package installation is needed.

## Generate a local configuration

From the checkout root, run **one** command for your host.

```sh
node mcp/config.mjs          # JSON with mcpServers
node mcp/config.mjs --codex  # Codex TOML
```

The command prints the absolute paths of your current Node executable and the server. It does not start a server, read keys or change settings. Keep local paths private. Merge the printed entry into your host's local MCP configuration without overwriting other entries. Restart the host and check for the six tools below. You can discover them without credentials. If your checkout or Node installation moves, regenerate the entry.

Keep approval required for each call. Leave automatic approval and automatic retries off. For a sandbox request, follow the secret injection steps below. If your host cannot isolate the secret, stop at discovery.

## Try it without a key

From the repository root:

```sh
node mcp/tests/check.mjs
```

This launches the actual server with synthetic credentials and intercepts HTTP locally. It exercises the host protocol and SDK without any live calls or credits. For offline chart data, use `node examples/demo.mjs bazi`. Starting the ordinary server lets you discover the tools without a key, but it does not calculate charts offline.

For an optional real-host test on macOS/Linux with Python 3 and a locally installed Codex CLI, run `python3 -B mcp/tests/host.py`. This uses the experimental Codex app-server interface (tested with 0.180.0-alpha.5.1), temporary settings and no model turn. It checks all six tools with no key, then compares six locally intercepted results with the stored v1 responses. It tests neither interactive approval prompts nor live authentication.

## Connect a host

1. Enable developer access and obtain a **sandbox** key for the precise chart operation and API version in the [developer console](https://orbityao-internal-s.tiboresetradar.workers.dev/developers/#console). A single key does not unlock all six operations.
2. Use your host's secret facility to inject **only** `ORBITYAO_SANDBOX_KEY` into the server process. Never put the key in a prompt, tool request, command argument, log or committed configuration. Restart the process after rotating the key.
3. Enable approval before tool calls. For a v1 BaZi sandbox key, ask the host to call `orbityao_bazi` **once** with exactly these arguments, taken from [the synthetic BaZi example](../samples/bazi.json):

```json
{
  "apiVersion": "v1",
  "mode": "CHART",
  "input": {
    "local": "2001-03-05T08:00",
    "zone": "Asia/Shanghai",
    "sex": "MALE",
    "query": "2024-01-02T07:15"
  }
}
```

Sandbox accepts fixed requests only. For a v2 compatibility option, use the entire `request` object from e.g. [this v2 example](../samples/bazi_common_v2.json) with the corresponding v2 key. Do not send the surrounding sample, path, response, or a key. Omitting a v2 profile selects the engine's standard calculation. V1 does not accept a profile.

## Tools and results

| Tool | Chart |
| --- | --- |
| `orbityao_bazi` | BaZi |
| `orbityao_ziwei` | Zi Wei Dou Shu, solar or lunar input |
| `orbityao_qimen` | Qi Men Dun Jia |
| `orbityao_meihua` | Mei Hua Yi Shu |
| `orbityao_liuren` | Da Liu Ren |
| `orbityao_liuyao` | Liu Yao |

The server negotiates MCP 2025-11-25 or 2025-06-18. After initialization and the initialized notification, use `tools/list` to see exact schemas and examples, then `tools/call`. Only chart calculations are exposed. Use the SDK directly for study operations. One JSON message per line, at most 65,536 UTF-16 code units per request. The server processes calls sequentially.

Parse `result.content[0].text` as JSON. A successful call returns the SDK envelope including `requestId`, `result.chart`, `result.sections` and `result.professional`. Treat chart labels and tables as data. A tool failure sets `result.isError` and returns a code, with an HTTP status when available. Unknown methods or tools return protocol errors.

- `KEY_NOT_CONFIGURED` or 401: check the selected environment, secret injection and expiry.
- 403: check operation and version permission. Do not fall back to a different key.
- `INVALID_INPUT` or 422: check the exact sample and input schema.
- 429: check usage and shared limits. If present, `retryAfter` gives seconds as a string.
- 503, `UPSTREAM_UNAVAILABLE` or `INVALID_RESPONSE`: the result is uncertain. Check usage before considering another request.

## Production and privacy

Custom inputs require a separate production key. Only after authorizing real calls, start a **separate** host configuration with `--production` appended to the arguments and inject only `ORBITYAO_API_KEY`. Environment selection is fixed at startup. Production calls can spend credits. Normal authentication, service-side validation, risk controls, quotas and rate limits apply in both environments. See [access conditions](../ACCESS.md). No automatic retries or redirects are performed by this server. Check your host's own retry and approval settings.

A live call sends the chart inputs to OrbitYao over HTTPS. The response can include these values. The host or model provider can retain both messages, even though this server does not log requests or persist results. Use synthetic data, and never share personal birth details or credentials in issues.
