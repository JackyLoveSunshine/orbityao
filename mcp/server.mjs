// OrbitYao local stdio server. No listener, tool-selected URL or credential input.
import { readFileSync } from 'node:fs'
import { once } from 'node:events'
import { OrbitYao, OrbitYaoError } from '../sdk/node/index.mjs'

const args = process.argv.slice(2)
if (args.length && (args.length !== 1 || args[0] !== '--production')) {
  console.error('Usage: node mcp/server.mjs [--production]')
  process.exit(1)
}
const environment = args.length ? 'production' : 'sandbox'
const key = process.env[args.length ? 'ORBITYAO_API_KEY' : 'ORBITYAO_SANDBOX_KEY']
const versions = ['2025-11-25', '2025-06-18']
const paths = ['orbityao', 'orbityao-v2'].map(name =>
  JSON.parse(readFileSync(new URL('../openapi/' + name + '.json', import.meta.url), 'utf8')).paths)
const engines = {bazi:'BaZi', ziwei:'Zi Wei Dou Shu', qimen:'Qi Men Dun Jia',
  meihua:'Mei Hua Yi Shu', liuren:'Da Liu Ren', liuyao:'Liu Yao'}
const tools = new Map()
const errors = new Map()
for (const [engine, label] of Object.entries(engines)) {
  const choices = [], examples = []
  for (const [i, operations] of paths.entries()) {
    const post = operations['/developer/v' + (i + 1) + '/engines/' + engine + '/calculations'].post
    const body = post.requestBody.content['application/json']
    choices.push(...(body.schema.anyOf ?? [body.schema]))
    examples.push(...Object.values(body.examples).map(e => e.value))
    for (const [status, response] of Object.entries(post.responses)) {
      if (status !== '200') errors.set(Number(status), response.description)
    }
  }
  const name = 'orbityao_' + engine
  const instructions = environment === 'sandbox'
    ? 'Sandbox accepts fixed examples only. Use ' + JSON.stringify(examples[0]) + ' for the v1 example.'
    : 'Production sends inputs to OrbitYao and can spend credits. Confirm before calling.'
  tools.set(name, {engine, spec: {
    name, description: 'Calculate a ' + label + ' chart. ' + instructions,
    inputSchema: {type:'object', properties: {apiVersion:{enum:['v1','v2']}, mode:{const:'CHART'},
      input:{type:'object'}, profile:{type:'string'}}, required:['apiVersion','mode','input'],
      additionalProperties:false, anyOf:choices, examples}
  }})
}

const record = v => !!v && typeof v === 'object' && !Array.isArray(v)
// Only the closed set of chart request schemas shipped with this SDK.
// Value ranges and calendar validity still receive authoritative API validation.
function matches(s, v) {
  if (s.anyOf) return s.anyOf.some(option => matches(option, v))
  if (s.enum) return s.enum.includes(v)
  switch (s.type) {
    case 'object':
      return record(v) && s.required.every(k => Object.hasOwn(v, k)) &&
        Object.entries(s.dependentRequired ?? {}).every(([k, deps]) =>
          !Object.hasOwn(v, k) || deps.every(dep => Object.hasOwn(v, dep))) &&
        Object.keys(v).every(k => Object.hasOwn(s.properties, k) && matches(s.properties[k], v[k]))
    case 'array': return Array.isArray(v) && v.length >= s.minItems && v.length <= s.maxItems &&
      v.every(x => matches(s.items, x))
    case 'integer': return Number.isInteger(v) && v >= s.minimum && v <= s.maximum
    case 'boolean': return typeof v === 'boolean'
    case 'string': return typeof v === 'string' && new RegExp(s.pattern).test(v)
    default: return false
  }
}

function result(data, isError = false) {
  return {content:[{type:'text', text:JSON.stringify(data)}], isError}
}
async function calculate({engine, spec}, request) {
  if (!matches({anyOf:spec.inputSchema.anyOf}, request)) return result({code:'INVALID_INPUT'}, true)
  if (!key || /[^!-~]/.test(key)) return result({code:'KEY_NOT_CONFIGURED'}, true)
  const {apiVersion, input, profile} = request
  try {
    const client = new OrbitYao({environment, apiVersion})
    const body = await client.calculate(engine, input, 'chart', {profile})
    if (body.apiVersion !== apiVersion || body.engine !== engine || body.mode !== 'CHART' ||
        typeof body.requestId !== 'string' || !record(body.result.chart) ||
        (key.length >= 8 && JSON.stringify(body).includes(key))) {
      return result({code:'INVALID_RESPONSE'}, true)
    }
    return result(body)
  } catch (e) {
    if (!(e instanceof OrbitYaoError)) return result({code:'UPSTREAM_UNAVAILABLE'}, true)
    const status = e.status
    const code = errors.get(status) === e.code ? e.code : 'INVALID_RESPONSE'
    const error = {status, code}
    if (status === 429 && typeof e.retryAfter === 'string' && /^[0-9]{1,9}$/.test(e.retryAfter)) {
      error.retryAfter = e.retryAfter
    }
    return result(error, true)
  }
}

let phase = 'start'
const failure = (code, message) => ({error:{code, message}})
async function dispatch(method, params) {
  if (method === 'ping') return {result:{}}
  if (method === 'initialize' && phase === 'start') {
    if (typeof params.protocolVersion !== 'string') return failure(-32602, 'Invalid parameters')
    phase = 'initializing'
    return {result:{
      protocolVersion:versions.includes(params.protocolVersion) ? params.protocolVersion : versions[0],
      capabilities:{tools:{}}, serverInfo:{name:'orbityao', version:'0.4.1'}
    }}
  }
  if (phase !== 'ready') return failure(-32600, 'Initialize first')
  if (method === 'tools/list') return {result:{tools:[...tools.values()].map(t => t.spec)}}
  if (method === 'tools/call') {
    const tool = tools.get(params.name)
    if (!tool || Object.keys(params).some(k => !['name','arguments','_meta'].includes(k))) {
      return failure(-32602, 'Invalid tool or parameters')
    }
    return {result:await calculate(tool, params.arguments)}
  }
  return failure(-32601, 'Method not found')
}

async function message(line) {
  let data
  try { data = JSON.parse(line) }
  catch { return {id:null, ...failure(-32700, 'Parse error')} }
  if (!record(data) || data.jsonrpc !== '2.0' || typeof data.method !== 'string' ||
      (Object.hasOwn(data, 'id') && typeof data.id !== 'string' && !Number.isSafeInteger(data.id))) {
    return {id:null, ...failure(-32600, 'Invalid request')}
  }
  const {id, method, params = {}} = data
  if (id === undefined) {
    if (method === 'notifications/initialized' && phase === 'initializing' && record(params)) phase = 'ready'
    return // Notifications never trigger calculations.
  }
  if (!record(params)) return {id, ...failure(-32602, 'Invalid parameters')}
  try { return {id, ...await dispatch(method, params)} }
  catch { return {id, ...failure(-32603, 'Internal error')} }
}

// Bound a single line even if a host omits its trailing newline.
let pending = '', oversized = false
process.stdin.setEncoding('utf8')
for await (const chunk of process.stdin) {
  const parts = chunk.split('\n')
  for (const [i, part] of parts.entries()) {
    if (pending.length + part.length > 65536) oversized = true
    if (!oversized) pending += part
    if (i === parts.length - 1) break
    const reply = oversized ? {id:null, ...failure(-32600, 'Request too large')} : await message(pending)
    pending = ''
    oversized = false
    if (reply && !process.stdout.write(JSON.stringify({jsonrpc:'2.0', ...reply}) + '\n')) {
      await once(process.stdout, 'drain')
    }
  }
}
