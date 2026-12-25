import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {OrbitYao, OrbitYaoError} from '../sdk/node/index.mjs'
import {demo, listDemos} from '../sdk/node/demo.mjs'
const read = name => JSON.parse(readFileSync(new URL('../'+name, import.meta.url)))
const spec = read('openapi/orbityao-v2.json'), manifest = read('snapshot.json')
let ids = Object.keys(manifest.v2.samples)
assert.equal(ids.length,8); assert.deepEqual(listDemos().slice(-8),ids)
if (process.argv.length > 2) {
  const selected = process.argv.slice(2)
  assert(selected.every(id => ids.includes(id)))
  ids = selected
}
process.env.ORBITYAO_SANDBOX_KEY = 'sample-test'; process.env.ORBITYAO_API_KEY = 'sample-live'
let calls=0, last, status=200, payload
fetch = async (url,options) => { calls++; last={url,...options}; return Response.json(payload,{status}) }
for(const id of ids){
 const pair=demo(id), req=pair.request
 const examples=Object.values(spec.paths[pair.path].post.requestBody.content['application/json'].examples).map(x=>x.value)
 assert(examples.some(v=>JSON.stringify(v)===JSON.stringify(req)))
 assert.equal(pair.response.requestId,'offline-'+id); assert.deepEqual(pair.response.profile,{id:req.profile,version:'1'})
 assert(pair.response.result.chart && pair.response.result.sections.length)
 payload=pair.response
 for(const [environment,server,key] of [['sandbox',0,'sample-test'],['production',1,'sample-live']]) {
  assert.deepEqual(await new OrbitYao({environment,apiVersion:'v2'}).calculate(payload.engine,req.input,'chart',{profile:req.profile}),payload)
  assert.equal(last.url,spec.servers[server].url+pair.path); assert.equal(last.headers.Authorization,'Bearer '+key)
  assert.equal(last.redirect,'error'); assert.deepEqual(JSON.parse(last.body),req)
 }
}
for(const [id,tool] of (process.argv.length > 2 ? [] : [['bazi','chart'],['meihua_count','count']])){
 const pair=demo(id); payload=pair.response
 assert.deepEqual(await new OrbitYao().calculate(payload.engine,pair.request.input,tool),payload)
 assert.deepEqual(JSON.parse(last.body),pair.request); assert(last.url.endsWith('/sandbox'+pair.path))
 payload={...payload,apiVersion:'v2',profile:{id:`${payload.engine}.${tool==='chart'?'standard':tool}.v1`,version:'1'}}
 assert.deepEqual(await new OrbitYao({apiVersion:'v2'}).calculate(payload.engine,pair.request.input,tool),payload)
 assert.deepEqual(JSON.parse(last.body),{...pair.request,apiVersion:'v2'})
}
assert.equal(calls,2*ids.length+(process.argv.length > 2 ? 0 : 4))
const pair=demo(ids[0]), req=pair.request
assert.throws(()=>new OrbitYao({apiVersion:'v3'}),TypeError)
await assert.rejects(new OrbitYao().calculate('bazi',req.input,'chart',{profile:req.profile}),TypeError)
assert.equal(calls,2*ids.length+(process.argv.length > 2 ? 0 : 4))
payload={...pair.response,profile:{id:'bazi.standard.v1',version:'1'}}
await assert.rejects(new OrbitYao({apiVersion:'v2'}).calculate('bazi',req.input,'chart',{profile:req.profile}),e=>e instanceof OrbitYaoError && e.code==='INVALID_RESPONSE')
status=422;payload={error:{code:'INVALID_INPUT'}}
await assert.rejects(new OrbitYao({apiVersion:'v2'}).calculate('bazi',req.input,'chart',{profile:req.profile}),e=>e instanceof OrbitYaoError && e.status===422)
assert.equal(calls,2*ids.length+(process.argv.length > 2 ? 0 : 4)+2)
console.log(`Node targeted profiles: ${ids.length} fixed pairs; ${calls} simulated requests passed`)
