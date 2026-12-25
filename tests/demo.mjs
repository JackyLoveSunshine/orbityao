import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

delete process.env.ORBITYAO_SANDBOX_KEY
delete process.env.ORBITYAO_API_KEY
globalThis.fetch = () => assert.fail('Unexpected network access')
const {demo, listDemos} = await import('../sdk/node/demo.mjs')
const spec = JSON.parse(readFileSync(new URL('../openapi/orbityao.json', import.meta.url)))
const ids = []
for (const [path, {post}] of Object.entries(spec.paths)) {
  for (const [name, {value}] of Object.entries(post.requestBody.content['application/json'].examples)) {
    const id = post.operationId.replace(/_chart$/, '') + (name === 'standard' ? '' : '_' + name)
    ids.push(id)
    const pair = demo(id)
    assert.equal(pair.path, path)
    assert.deepEqual(pair.request, value)
    const [engine, tool] = post.operationId.split('_')
    const r = pair.response
    assert.equal(r.engine, engine)
    assert.equal(r.apiVersion, 'v1')
    assert.equal(r.mode, value.mode)
    assert.equal(r.requestId, 'offline-' + id)
    assert.ok(r.result.sections.length)
    if (tool === 'chart') {
      assert.ok(r.result.chart && Array.isArray(r.result.professional))
    } else assert.equal(r.tool, tool)
    delete r.result
    assert.ok(demo(id).response.result)
  }
}
assert.equal(new Set(ids).size, 26)
assert.deepEqual(listDemos().slice(0, ids.length), ids)
for (const bad of ['../openapi/orbityao', 'unknown', '', null, {}]) assert.throws(() => demo(bad), TypeError)
assert.throws(() => demo('bazi', {}), TypeError)
console.log('26 offline pairs passed')
