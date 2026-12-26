// Run from a source checkout. No network unless --sandbox is explicitly selected.
import {OrbitYao, OrbitYaoError} from '../sdk/node/index.mjs'
import {demo} from '../sdk/node/demo.mjs'

const summaries = {
  bazi: c => [c.year, c.month, c.day, c.hour].join(' · '),
  ziwei: c => 'Life ' + c.ming + ', body ' + c.shen + ', ' + c.palaces.length + ' palaces',
  qimen: c => c.dun + ' ' + c.ju + ', ' + c.palaces.length + ' palaces',
  meihua: c => c.original.name + ' → ' + c.changed.name + ', moving line ' + c.movingLine,
  liuren: c => c.transmissions.map(t => [t.initial, t.middle, t.final].join(' → ')).join(' / '),
  liuyao: c => c.original.name + (c.changed ? ' → ' + c.changed.name : ' (static)')
}

async function main([id = 'bazi', mode, ...extra]) {
  if (!Object.hasOwn(summaries, id) || (mode !== undefined && mode !== '--sandbox') || extra.length) {
    console.error('Usage: node examples/chart-card.mjs [' + Object.keys(summaries).join('|') + '] [--sandbox]')
    process.exitCode = 1
    return
  }
  const pair = demo(id)
  const reply = mode === '--sandbox'
    ? await new OrbitYao().calculate(id, pair.request.input)
    : pair.response
  if (reply.apiVersion !== 'v1' || reply.engine !== id || reply.mode !== 'CHART') throw new Error()
  const {chart, sections, professional} = reply.result
  console.log(id, mode ? '(sandbox)' : '(offline snapshot)')
  console.log(summaries[id](chart))
  console.log(sections.length, sections.length === 1 ? 'section /' : 'sections /',
    professional.length, professional.length === 1 ? 'professional table' : 'professional tables')
}

try {
  await main(process.argv.slice(2))
} catch (err) {
  if (err instanceof OrbitYaoError) {
    console.error('HTTP', err.status, err.status === 429 ? 'Check quota and Retry-After.' : 'Check the integration guide.')
  } else {
    console.error('Check the sample files or sandbox key and network. Check usage before retrying.')
  }
  process.exitCode = 1
}
