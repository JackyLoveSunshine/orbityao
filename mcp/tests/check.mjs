import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {readFileSync} from 'node:fs'
import {demo} from '../../sdk/node/demo.mjs'

const rpc = (id, method, params) => ({id, jsonrpc:'2.0', method, params})
const init = (version = '2025-06-18') => rpc(0, 'initialize', {
  protocolVersion:version, clientInfo:{name:'test', version:'1'}, capabilities:{}
})
const ready = rpc(undefined, 'notifications/initialized')
const call = (id, engine, request) => rpc(id,'tools/call',{name:'orbityao_' + engine, arguments:request})
const bazi = demo('bazi').request
const decoded = message => JSON.parse(message.result.content[0].text)
const charts = []
for (const spec of ['orbityao', 'orbityao-v2']) {
  const {paths} = JSON.parse(readFileSync(new URL('../../openapi/' + spec + '.json', import.meta.url)))
  for (const [path, {post}] of Object.entries(paths)) {
    if (!path.endsWith('/calculations')) continue
    for (const {value} of Object.values(post.requestBody.content['application/json'].examples)) {
      charts.push([path.split('/')[4], value])
    }
  }
}
assert.equal(charts.length, 22)
function run(messages, expectedCalls, {prod = false, errors = false, noKey = false} = {}) {
  const env = {}
  if (!noKey || prod) env.ORBITYAO_SANDBOX_KEY = 'synthetic-sandbox'
  if (!noKey || !prod) env.ORBITYAO_API_KEY = 'synthetic-prod'
  if (prod) env.TEST_PRODUCTION = '1'
  if (errors) env.TEST_ERRORS = '1'
  const p = spawnSync(process.execPath, ['--import', new URL('./transport.mjs', import.meta.url).href,
    fileURLToPath(new URL('../server.mjs', import.meta.url)), ...(prod ? ['--production'] : [])], {
      env, encoding:'utf8', stdio:['pipe','pipe','pipe','pipe'], timeout:10000, maxBuffer:4_000_000,
      input:messages.map(m => typeof m === 'string' ? m : JSON.stringify(m)).join('\n') + '\n'
    })
  assert.equal(p.status, 0)
  assert.equal(p.stderr, '')
  assert.equal(p.output[3], '.'.repeat(expectedCalls))
  assert.ok(!p.stdout.includes('synthetic-'))
  const replies = p.stdout.trim().split('\n').map(s => JSON.parse(s))
  for (const r of replies) assert.equal(r.jsonrpc,'2.0')
  return replies
}

for (const prod of [false, true]) {
  const version = prod ? '2025-11-25' : '2025-06-18'
  const [hello, list, ...results] = run([init(version),ready,rpc('list','tools/list'),
    ...charts.map(([engine, body], i) => call(1+i, engine, body))],22,{prod})
  assert.equal(hello.result.protocolVersion, version)
  assert.equal(list.id, 'list')
  assert.equal(list.result.tools.length, 6)
  assert.equal(results.length,22)
  for (const [i, r] of results.entries()) {
    const [engine, request] = charts[i]
    assert.equal(r.id,1+i)
    assert.equal(r.result.isError,false)
    const body = decoded(r)
    assert.equal(body.engine, engine)
    assert.equal(body.apiVersion, request.apiVersion)
    if (request.apiVersion === 'v2') assert.equal(body.profile.id,request.profile ?? engine+'.standard.v1')
    assert.ok(body.result.chart)
    const spec = list.result.tools.find(t => t.name === 'orbityao_'+engine)
    assert.ok(spec.inputSchema.examples.some(v => JSON.stringify(v) === JSON.stringify(request)))
  }
  const missing = run([init(),ready,call(1,'bazi',bazi)],0,{prod,noKey:true})
  assert.equal(decoded(missing[1]).code,'KEY_NOT_CONFIGURED')
}

const refused = run([init(),ready,...Array.from({length:8},(_,i) => call(i+1,'bazi',bazi))],8,{errors:true}).slice(1)
assert.ok(refused.every(r => r.result.isError))
assert.deepEqual(refused.map(decoded), [
  {status:401,code:'UNAUTHENTICATED'}, {status:403,code:'FORBIDDEN'},
  {status:429,code:'RATE_LIMITED',retryAfter:'17'}, {status:503,code:'UNAVAILABLE'},
  {status:422,code:'INVALID_INPUT'}, {status:400,code:'INVALID_RESPONSE'},
  {code:'INVALID_RESPONSE'}, {code:'UPSTREAM_UNAVAILABLE'}
])

const invalid = [
  {...bazi, apiVersion:'v3'}, {...bazi, mode:'STUDY'}, {...bazi, profile:'bazi.standard.v1'},
  {...bazi, apiVersion:'v2', profile:'qimen.standard.v1'}, {...bazi, url:'https://example.invalid'},
  {...bazi, environment:'production'}, {...bazi, input:{...bazi.input,key:'test'}},
  {...bazi, input:{...bazi.input,local:'invalid'}}, {...bazi, input:null}, {...bazi,input:[]}
]
const lines = run(['{', 'X'.repeat(66000), call(1,'bazi',bazi), init('future'), call(2,'bazi',bazi),
  ready, call(undefined,'bazi',bazi), rpc(3,'unexpected'), call(4,'other',bazi),
  rpc(5,'tools/call',{name:'orbityao_bazi',arguments:bazi,url:'override'}),
  ...invalid.map((v,i) => call('bad'+i,'bazi',v)),
  call(6,'liuyao',{...demo('liuyao').request,input:{rawLinesBottomUp:[7,8,9,6,7,8],month:'ZI'}}),
  rpc(7,'ping')],0)
assert.equal(lines[3].result.protocolVersion,'2025-11-25')
assert.deepEqual(lines.slice(0,8).map(r => r.error?.code),
  [-32700,-32600,-32600,undefined,-32600,-32601,-32602,-32602])
assert.equal(lines.length,8+invalid.length+2)
for (const r of lines.slice(8,-1)) assert.equal(decoded(r).code,'INVALID_INPUT')
assert.deepEqual(lines.at(-1),{jsonrpc:'2.0',id:7,result:{}})
console.log('MCP stdio: 22 chart requests x 2 environments, missing keys, protocol, validation and redacted failures passed (mock HTTP).')
