import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {demo} from '../sdk/node/demo.mjs'
import {fileURLToPath} from 'node:url'

const script = fileURLToPath(new URL('../examples/chart-card.mjs', import.meta.url))
const run = (...args) => spawnSync(process.execPath, [script,...args], {encoding:'utf8',env:{}})
for (const id of ['bazi','ziwei','qimen','meihua','liuren','liuyao']) {
  const {status, stdout, stderr} = run(id)
  assert.equal(status,0)
  assert.equal(stderr,'')
  assert.ok(stdout.startsWith(id+' (offline snapshot)'))
  assert.doesNotMatch(stdout,/undefined|null|NaN/)
  const {sections,professional} = demo(id).response.result
  assert.equal(stdout.trim().split('\n').at(-1),
    `${sections.length} section${sections.length === 1 ? '' : 's'} / ${professional.length} professional table${professional.length === 1 ? '' : 's'}`)
}
for (const args of [['constructor'],['bazi','--production'],['ziwei','--sandbox','extra'],['bazi','--sandbox']]) {
  const {status, stdout, stderr} = run(...args)
  assert.equal(status,1)
  assert.equal(stdout,'')
  assert.match(stderr,/Usage:|sandbox key/)
}

// Test opt-in sandbox transport in-process with no network or inherited credentials.
const pair = demo('bazi')
const previous = {fetch:globalThis.fetch, argv:process.argv, log:console.log, error:console.error, exitCode:process.exitCode}
const output = []
let calls = 0
process.env.ORBITYAO_SANDBOX_KEY = 'mock-sandbox-only'
try {
  globalThis.fetch = async (url, options) => {
    calls++
    assert.equal(new URL(url).pathname, '/sandbox'+pair.path)
    assert.deepEqual(JSON.parse(options.body), pair.request)
    assert.equal(options.headers.Authorization,'Bearer mock-sandbox-only')
    return calls === 1 ? Response.json(pair.response) : Response.json({error:{code:'LIMIT'}},{status:429})
  }
  process.argv = [process.execPath, script, 'bazi','--sandbox']
  console.log = console.error = (...args) => output.push(args.join(' '))
  await import('../examples/chart-card.mjs?ok')
  assert.equal(calls,1)
  assert.ok(output.includes('辛巳 · 庚寅 · 丁卯 · 甲辰'))
  await import('../examples/chart-card.mjs?limit')
  assert.equal(calls,2)
  assert.equal(process.exitCode,1)
  assert.match(output.at(-1),/HTTP 429/)
  assert.doesNotMatch(output.join(' '),/mock-sandbox-only/)
} finally {
  globalThis.fetch = previous.fetch
  process.argv = previous.argv
  console.log = previous.log
  console.error = previous.error
  process.exitCode = previous.exitCode
}
console.log('6 offline cards, 4 invalid/missing-key cases and 2 simulated sandbox outcomes passed')
