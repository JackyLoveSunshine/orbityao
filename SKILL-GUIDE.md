# OrbitYao Skill 0.1.1

Use the **skill-v0.1.1** source checkout with Node.js 20+. It contains the Skill, SDK 0.4.1 and the sample files together. The older **v0.4.1** SDK tag predates the Skill. No global install, host changes, server startup or credentials are needed for the sample reader.

## Project install

From the checkout root run `node skills/install.mjs codex` or `node skills/install.mjs claude`. This copies the Skill to `.agents/skills/orbityao` or `.claude/skills/orbityao` under the current project. Review local changes before committing in another project. Restart the host. If the name does not appear, confirm the project root, check discovery settings and compare the copy. A read-only host may discover a skill but fail to start a conversation. Use a supported writable host environment. Do not relax permissions on shared directories.

The installer checks the new copy in a temporary directory before putting it in place. If an earlier attempt left an empty `orbityao` folder in the install location, run the new installer again against the same project. You do not need to delete anything.

| Exit | Meaning and next step |
| --- | --- |
| 0 | Installed, or the same files were already present. Reopen the project. |
| 1 | Check the project path, permissions and links. The installer attempts to clean up its temporary copy. Empty parent directories may remain. |
| 2 | A different nonempty copy exists. Your files were preserved. Compare them before upgrading. |

For updates, compare with `git diff --no-index skills/orbityao .agents/skills/orbityao` (exit 1 means differences). Preserve custom edits, move the old copy to a private backup outside the discovery directory, then install again from the new tagged checkout. Restore the backup if necessary. Use a trusted project path. The project directory itself and the install directories inside it must not be symlinks. Ancestor paths may resolve through links. For removal, move just the installed copy outside the discovery directory.

## Cross-project · 跨项目 / 跨專案

Use an existing project directory. Replace paths below. The copied Skill still needs the original checkout for offline data. Tell the assistant its location or pass it after the sample ID. Do not post local paths in support requests.

macOS / Linux, from the OrbitYao checkout:

```sh
node skills/install.mjs codex "/path/to/My Project"
node "/path/to/My Project/.agents/skills/orbityao/scripts/example.mjs" ziwei_lunar "$PWD" --full
```

Windows PowerShell (example commands, not yet tested on Windows):

```powershell
node .\skills\install.mjs codex "C:\Work\My Project"
node "C:\Work\My Project\.agents\skills\orbityao\scripts\example.mjs" ziwei_lunar "$PWD" --full
```

简体中文：从仓库根目录运行，替换为已有项目路径。重复安装相同版本会成功跳过。遇到副本差异先比较并备份，移出旧副本后再装。跨项目读取时传入原仓库根目录。Windows 命令尚未实机验证。

繁體中文：從儲存庫根目錄執行，替換為現有專案路徑。相同副本會略過。遇到差異請先比對及備份，移出舊副本再安裝。跨專案讀取時傳入原儲存庫根目錄。Windows 指令尚未實機驗證。

## Official chart website

[English](https://orbityao-internal-s.tiboresetradar.workers.dev/en/) · [简体中文](https://orbityao-internal-s.tiboresetradar.workers.dev/) · [繁體中文](https://orbityao-internal-s.tiboresetradar.workers.dev/zh-hant/)

Use these exact links for self-service charts. Do not enter personal data at an address guessed by an assistant. For online tool calls, review [what gets sent](ACCESS.md#before-sending-personal-data) before confirming.

## What the assistant can show

| Try asking | Check |
| --- | --- |
| Compare both BaZi stage tables | Day stem and each pillar’s own stem under both conventions |
| 比對紫微公曆和農曆範例 | Compare by palace branch, including empty star lists |
| Why is the Qi Men center empty? | The earth stem remains |
| 展示梅花固定盘的互卦 | Read the full pair, not just the short card |
| 大六壬的月将是月支吗？ | Keep these inputs distinct |
| Draft six lines top first, 8 7 6 9 8 7 | Show bottom first [7,8,9,6,7,8] without sending |

In the 0.1.0 acceptance test, a real local Codex exchange (translated and shortened) asked why the fixed BaZi sample contained two readings. The assistant read the installed Skill and the full example, then displayed both [sets of values](ACCESS.md#two-bazi-stage-tables). Six separate offline conversations were exercised in macOS Codex CLI 0.180.0-alpha.5.1. A separate interactive sandbox tool prompt, confirmed once without a key, returned KEY_NOT_CONFIGURED. This does not verify a live API call or Claude Code model selection.

Read [field notes](skills/orbityao/references/fields.md). For complete stored data run `node skills/orbityao/scripts/example.mjs bazi --full`. The short view lists tables and request metadata. A null profile in that view means no explicit profile field in the saved response. For study operations use [SDK examples](EXAMPLES.md). For live use review [access](ACCESS.md) and [MCP](mcp/README.md). No API key belongs in chat.

Verify installation behavior locally with `node tests/skill-install.mjs`. The [separate MIT grant](skills/orbityao/LICENSE) covers only the Skill directory. Neither the Skill nor SDK MIT license covers `skills/install.mjs`. See [distribution terms](ACCESS.md#skill-distribution) before packaging files.
