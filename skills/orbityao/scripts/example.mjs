import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {basename, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const hashes = JSON.parse(readFileSync(new URL('./samples.json', import.meta.url), 'utf8'))
const args = process.argv.slice(2)
if (args.length === 1 && args[0] === '--list') {
  console.log(Object.keys(hashes).join('\n'))
  process.exit(0)
}
const full = args.at(-1) === '--full'
if (full) args.pop()
const [id, root] = args
if (!Object.hasOwn(hashes, id) || args.length > 2 || root?.startsWith('-')) {
  console.error('Use --list or SAMPLE_ID [SDK_DIRECTORY] [--full]. Custom charts require production access.')
  process.exit(1)
}
// Source tree: skills/orbityao. Project installs: .agents/skills or .claude/skills.
const base = fileURLToPath(new URL('../../../', import.meta.url))
const sdk = root ?? (['.agents', '.claude'].includes(basename(base)) ? resolve(base, '..') : base)
try {
  const bytes = readFileSync(resolve(sdk, 'samples', id + '.json'))
  if (createHash('sha256').update(bytes).digest('hex') !== hashes[id]) throw Error()
  const pair = JSON.parse(bytes)
  const {request, response} = pair
  const {chart, sections, professional} = response.result
  const data = full ? pair : {
    request, chart, requestId:response.requestId, profile:response.profile ?? null,
    tables:{sections:sections.map(t=>t.title), professional:professional.map(t=>t.title)}
  }
  console.log(JSON.stringify({source:'offline · OrbitYao SDK v0.4.1', id, ...data}, null, 2))
} catch {
  console.error('Missing or changed sample. Supply an unmodified OrbitYao SDK v0.4.1 checkout.')
  process.exit(2)
}
