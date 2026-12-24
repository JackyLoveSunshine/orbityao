// Node.js 20+. No browser keys, redirects or automatic retries.
const paths = new Map([
  [JSON.stringify(["bazi", "chart"]), "/developer/v1/engines/bazi/calculations"],
  [JSON.stringify(["ziwei", "chart"]), "/developer/v1/engines/ziwei/calculations"],
  [JSON.stringify(["ziwei", "stars"]), "/developer/v1/engines/ziwei/studies/stars"],
  [JSON.stringify(["ziwei", "fly"]), "/developer/v1/engines/ziwei/studies/fly"],
  [JSON.stringify(["ziwei", "software"]), "/developer/v1/engines/ziwei/studies/software"],
  [JSON.stringify(["qimen", "chart"]), "/developer/v1/engines/qimen/calculations"],
  [JSON.stringify(["qimen", "qin"]), "/developer/v1/engines/qimen/studies/qin"],
  [JSON.stringify(["qimen", "cycle"]), "/developer/v1/engines/qimen/studies/cycle"],
  [JSON.stringify(["meihua", "chart"]), "/developer/v1/engines/meihua/calculations"],
  [JSON.stringify(["meihua", "count"]), "/developer/v1/engines/meihua/studies/count"],
  [JSON.stringify(["meihua", "tone"]), "/developer/v1/engines/meihua/studies/tone"],
  [JSON.stringify(["meihua", "knife"]), "/developer/v1/engines/meihua/studies/knife"],
  [JSON.stringify(["meihua", "ox"]), "/developer/v1/engines/meihua/studies/ox"],
  [JSON.stringify(["liuren", "chart"]), "/developer/v1/engines/liuren/calculations"],
  [JSON.stringify(["liuren", "book"]), "/developer/v1/engines/liuren/studies/book"],
  [JSON.stringify(["liuren", "clock"]), "/developer/v1/engines/liuren/studies/clock"],
  [JSON.stringify(["liuyao", "chart"]), "/developer/v1/engines/liuyao/calculations"],
  [JSON.stringify(["liuyao", "count"]), "/developer/v1/engines/liuyao/studies/count"],
  [JSON.stringify(["liuyao", "tone"]), "/developer/v1/engines/liuyao/studies/tone"],
  [JSON.stringify(["liuyao", "knife"]), "/developer/v1/engines/liuyao/studies/knife"],
  [JSON.stringify(["liuyao", "ox"]), "/developer/v1/engines/liuyao/studies/ox"],
  [JSON.stringify(["liuyao", "coins"]), "/developer/v1/engines/liuyao/studies/coins"],
  [JSON.stringify(["liuyao", "coins2"]), "/developer/v1/engines/liuyao/studies/coins2"],
  [JSON.stringify(["liuyao", "stalk"]), "/developer/v1/engines/liuyao/studies/stalk"],
  [JSON.stringify(["liuyao", "castTime"]), "/developer/v1/engines/liuyao/studies/castTime"],
])

export class OrbitYaoError extends Error {
  constructor(status, code, requestId, retryAfter) {
    super('OrbitYao HTTP ' + status + ': ' + code)
    Object.assign(this, {status, code, requestId, retryAfter})
  }
}

export class OrbitYao {
  #key
  #base
  constructor({environment = 'sandbox'} = {}) {
    if (!['sandbox', 'production'].includes(environment)) throw new TypeError('Invalid environment')
    const sandbox = environment === 'sandbox'
    const name = sandbox ? 'ORBITYAO_SANDBOX_KEY' : 'ORBITYAO_API_KEY'
    this.#key = process.env[name]
    if (!this.#key || /[^!-~]/.test(this.#key)) throw new Error('Missing or invalid ' + name)
    this.#base = 'https://orbityao-internal-s.tiboresetradar.workers.dev' + (sandbox ? '/sandbox' : '/api')
  }

  async calculate(engine, input, tool = 'chart') {
    if (typeof engine !== 'string' || typeof tool !== 'string' || !input ||
        typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Invalid operation or input')
    const path = paths.get(JSON.stringify([engine, tool]))
    if (!path) throw new TypeError('Unsupported operation')
    const response = await fetch(this.#base + path, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
      headers: {'Content-Type': 'application/json', Authorization: 'Bearer ' + this.#key},
      body: JSON.stringify({apiVersion:'v1', mode:tool === 'chart' ? 'CHART' : 'STUDY', input})
    })
    let payload
    try { payload = await response.json() } catch (err) { if (!(err instanceof SyntaxError)) throw err }
    if (response.status === 200 && payload?.result && typeof payload.result === 'object' &&
        !Array.isArray(payload.result)) return payload
    throw new OrbitYaoError(response.status, payload?.error?.code || 'INVALID_RESPONSE',
      payload?.requestId, response.headers.get('Retry-After'))
  }
}
