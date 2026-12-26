// Print a local registration only. Never inspect credentials or edit host settings.
import {fileURLToPath} from 'node:url'

const args = process.argv.slice(2)
if (args.length > 1 || (args.length && args[0] !== '--codex')) {
  console.error('Usage: node mcp/config.mjs [--codex]')
  process.exit(1)
}
const server = {
  command: process.execPath,
  args: [fileURLToPath(new URL('./server.mjs', import.meta.url))]
}
if (args.length) {
  console.log('[mcp_servers.orbityao]')
  console.log('command = ' + JSON.stringify(server.command))
  console.log('args = ' + JSON.stringify(server.args))
} else {
  console.log(JSON.stringify({mcpServers: {orbityao: server}}, null, 2))
}
