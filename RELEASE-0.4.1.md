# OrbitYao SDK 0.4.1 · Release draft

**Local candidate only.** Neither npm nor PyPI publication has been verified.
Use a source checkout and the [local build instructions](INTEGRATION.md) until
the registry files have been independently installed and checked.

- Try a [synthetic example](EXAMPLES.md) offline and compare the solar and lunar
  Zi Wei samples with `python3 -B -m examples.compare_ziwei` from the checkout root.
- Start with the [English](README.md), [简体中文](README.zh-CN.md) or
  [繁體中文](README.zh-TW.md) guide. For tool integration see [MCP](mcp/README.md).
- Both server clients retain their API contracts and have zero runtime dependencies.
  Node.js 20+ includes ESM declarations. Python requires 3.10 or later.
  The [MIT notice](sdk/LICENSE) covers the SDK. The hosted service, sample data
  and MCP server are separate.
- The proposed GitHub checks test examples, client contracts, MCP and local packages.
  They do not publish packages or use service keys. Report problems with synthetic inputs only.

Offline samples replay saved responses. A live sandbox call needs a scoped key and
counts against usage limits. Keep keys on the server. See [access and limits](ACCESS.md).
