// Test-only preload. Synthetic traffic is intercepted before any network request.
import {writeSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {demo, listDemos} from '../../sdk/node/demo.mjs'

const charts = listDemos().map(demoId => demo(demoId)).filter(s => s.request.mode === 'CHART')
let n = 0
globalThis.fetch = async (url, init) => {
  writeSync(3, '.')
  const key = process.env.TEST_PRODUCTION ? 'synthetic-prod' : 'synthetic-sandbox'
  const base = 'https://orbityao-internal-s.tiboresetradar.workers.dev' +
    (process.env.TEST_PRODUCTION ? '/api' : '/sandbox')
  const request = JSON.parse(init.body)
  const sample = charts.find(s => {
    const expected = s.request.apiVersion === 'v1' && request.apiVersion === 'v2'
      ? {...s.request, apiVersion:'v2'} : s.request
    return base + s.path.replace('/v1/', '/' + request.apiVersion + '/') === url &&
      isDeepStrictEqual(expected, request)
  })
  if (!sample || init.method !== 'POST' || init.redirect !== 'error' ||
      init.headers.Authorization !== 'Bearer ' + key) throw Error('Unexpected SDK call')
  if (process.env.TEST_ERRORS) {
    const [status, code] = [[401,'UNAUTHENTICATED'],[403,'FORBIDDEN'],[429,'RATE_LIMITED'],
      [503,'UNAVAILABLE'],[422,'INVALID_INPUT'],[400,key],[200,'echo'],[200,'network']][n++]
    if (code === 'network') throw Error(key)
    if (code === 'echo') return Response.json({...sample.response, requestId:key})
    return Response.json({error:{code, path:key}, requestId:key},
      {status, headers:{'Retry-After':status === 429 ? '17' : key}})
  }
  if (request.apiVersion === 'v2' && !request.profile) {
    return Response.json({...sample.response, apiVersion:'v2',
      profile:{id:sample.response.engine + '.standard.v1', version:'1'}})
  }
  return Response.json(sample.response)
}
