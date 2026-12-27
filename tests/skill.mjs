import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {readFileSync, cpSync, mkdtempSync, rmSync, symlinkSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const sdk = fileURLToPath(new URL('../', import.meta.url))
const skill = fileURLToPath(new URL('../skills/orbityao/', import.meta.url))
const run = (...args) => spawnSync(process.execPath,[skill+'scripts/example.mjs',...args],{encoding:'utf8',env:{}})
const ids = run('--list').stdout.trim().split('\n')
assert.equal(new Set(ids).size,15)
const tools = new Set()
for (const id of ids) {
  const pair = JSON.parse(readFileSync(sdk+'samples/'+id+'.json','utf8'))
  const full = JSON.parse(run(id,sdk,'--full').stdout)
  assert.deepEqual(full.response,pair.response)
  assert.deepEqual(full.request,pair.request)
  assert.equal(pair.request.mode,'CHART')
  const card = JSON.parse(run(id).stdout)
  assert.match(card.source,/offline/)
  assert.deepEqual(card.chart,pair.response.result.chart)
  const tool = 'orbityao_'+pair.path.split('/').at(-2)
  assert.ok(readFileSync(skill+'SKILL.md','utf8').includes(tool))
  tools.add(tool)
}
assert.equal(tools.size,6)
for (const args of [[],['../bazi'],['ziwei_stars'],['constructor'],['bazi',sdk,'extra'],['bazi',skill]]) {
  const r=run(...args)
  assert.ok(r.status>0)
  assert.equal(r.stdout,'')
}
console.log('PASS 15 offline charts, full pairs, 6 tools and 6 invalid cases')

// Compare each offline request with the actual server's published tool schema.
// Only initialize and discover. No keys, no calculations.
const messages = [
  {id:1,method:'initialize',params:{protocolVersion:'2025-11-25'}},
  {method:'notifications/initialized'},
  {id:2,method:'tools/list'}
]
const proc = spawnSync(process.execPath,[sdk+'mcp/server.mjs'],{
  input:messages.map(m=>JSON.stringify({jsonrpc:'2.0',...m})).join('\n')+'\n',
  env:{}, encoding:'utf8', timeout:10000
})
assert.equal(proc.status,0)
const [,list] = proc.stdout.trim().split('\n').map(line=>JSON.parse(line))
assert.deepEqual(new Set(list.result.tools.map(t=>t.name)),tools)
for (const id of ids) {
  const {request,path} = JSON.parse(readFileSync(sdk+'samples/'+id+'.json','utf8'))
  const tool = list.result.tools.find(t=>t.name==='orbityao_'+path.split('/').at(-2))
  assert.ok(tool.inputSchema.examples.some(e=>JSON.stringify(e)===JSON.stringify(request)),id)
}
console.log('PASS MCP discovery and 15 exact request examples')

// Exercise both documented project layouts in a disposable directory.
const project = mkdtempSync(join(tmpdir(),'orbityao skill '))
try {
  symlinkSync(sdk+'samples', join(project,'samples'), 'junction')
  for (const host of ['.agents', '.claude']) {
    const installed = join(project,host,'skills','orbityao')
    cpSync(skill, installed, {recursive:true})
    const out = spawnSync(process.execPath,[join(installed,'scripts/example.mjs'),'bazi'],{cwd:tmpdir(),env:{},encoding:'utf8'})
    assert.equal(out.status,0)
    assert.equal(JSON.parse(out.stdout).chart.day,'丁卯')
  }
} finally {
  rmSync(project, {recursive:true,force:true})
}
console.log('PASS project installs from an unrelated working directory')
