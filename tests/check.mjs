import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {OrbitYao, OrbitYaoError} from '../sdk/node/index.mjs'
const spec = JSON.parse(readFileSync('openapi/orbityao.json'))
process.env.ORBITYAO_SANDBOX_KEY = 'sample-test'
process.env.ORBITYAO_API_KEY = 'sample-live'
let last, calls = 0, status = 200
globalThis.fetch = async (url, opts) => {
  calls++
  last = {url, ...opts}
  return Response.json(status === 200 ? {engine:'bazi',requestId:'example',result:{chart:{}}} :
    {error:{code:'TEST'}}, {status})
}
for (const [path, {post}] of Object.entries(spec.paths)) {
  const [engine, tool] = post.operationId.split('_')
  for (const {value} of Object.values(post.requestBody.content['application/json'].examples)) {
    for (const [environment, i, key] of [['sandbox',0,'sample-test'],['production',1,'sample-live']]) {
      await new OrbitYao({environment}).calculate(engine,value.input,tool)
      assert.equal(last.url,spec.servers[i].url + path)
      assert.equal(last.method,'POST')
      assert.equal(last.redirect,'error')
      assert.equal(last.headers.Authorization,'Bearer ' + key)
      assert.deepEqual(JSON.parse(last.body),value)
    }
  }
}
assert.equal(calls,52)
await import('../examples/chart.mjs')
assert.equal(last.url,spec.servers[0].url + '/developer/v1/engines/bazi/calculations')
for (status of [302,401,422,429,503]) {
  await assert.rejects(new OrbitYao().calculate('bazi',{}),e=>e instanceof OrbitYaoError && e.status===status)
}
assert.equal(calls,58)
console.log('Node: 52 example requests, demo and failure paths passed')
