import {OrbitYao, type ChartInputs, type ChartEnvelope, type Engine,
  type QimenQinChartInput, type ZiweiSoftwareInput} from '../sdk/node/index.mjs'

// Compile only. No top-level API calls.
async function inspect(client: OrbitYao, v2: OrbitYao<'v2'>, dynamic: Engine) {
  const time = {local:'2001-03-05T08:00', zone:'Asia/Shanghai'}
  const bazi = await client.calculate('bazi', time)
  bazi.result.chart.day.toUpperCase()
  // @ts-expect-error BaZi is not a palace chart.
  bazi.result.chart.palaces
  const lunar = {birthYearGanzhi:'辛巳', originalMonth:2, birthDay:11, isLeapMonth:false,
    hourBranch:'CHEN', sexForRule:'MALE'} satisfies ChartInputs['ziwei']
  const ziwei = await client.calculate('ziwei', lunar)
  ziwei.result.chart.palaces[0].stars.join(',')
  const software = {...time, query:'2024-01-02T07:15', sex:'MALE'} satisfies ZiweiSoftwareInput
  const z = await v2.calculate('ziwei', software, 'chart', {profile:'ziwei.software.v1'})
  z.result.chart.ming.toLowerCase()
  const qin = {...time, table:'A', month:2} satisfies QimenQinChartInput
  const qi = await v2.calculate('qimen', qin, 'chart', {profile:'qimen.qin-chart.v1'})
  const star = qi.result.chart.palaces[0].star
  if (Array.isArray(star)) star[0].carriedStem.toLowerCase()
  // @ts-expect-error A star may be null or a pair.
  star.toUpperCase()
  const mei = await client.calculate('meihua',time)
  mei.result.chart.changed.lines[5]
  const ren = await client.calculate('liuren', {dayGanzhi:'丙寅',hourBranch:'CHOU',
    monthGeneralBranch:'YIN'} satisfies ChartInputs['liuren'])
  ren.result.chart.transmissions[0].initial
  const yao = await client.calculate('liuyao',{rawLinesBottomUp:[7,8,9,6,7,8]} satisfies ChartInputs['liuyao'])
  yao.result.chart.changed?.name
  // @ts-expect-error A static chart need not have a changed hexagram.
  yao.result.chart.changed.name
  // @ts-expect-error Six bottom-up lines required.
  const short: ChartInputs['liuyao'] = {rawLinesBottomUp:[7,8]}
  const chart: ChartEnvelope<Engine> = await client.calculate(dynamic,time)
  if (chart.engine === 'bazi') chart.result.chart.hour
  void short
}
void inspect

function checkVersion(reply: ChartEnvelope<'bazi', 'v1' | 'v2'>) {
  if (reply.apiVersion === 'v2') return reply.profile.id
  // @ts-expect-error v1 does not include a profile.
  return reply.profile
}
void checkVersion

const lines = [7,8,9,6,7,8] satisfies ChartInputs['liuyao']['rawLinesBottomUp']
const dated = {rawLinesBottomUp:lines,month:'SHEN',day:'甲子'} satisfies ChartInputs['liuyao']
// @ts-expect-error Month requires day.
const onlyMonth: ChartInputs['liuyao'] = {rawLinesBottomUp:lines,month:'SHEN'}
// @ts-expect-error Day requires month.
const onlyDay: ChartInputs['liuyao'] = {rawLinesBottomUp:lines,day:'甲子'}
void [dated, onlyMonth, onlyDay]
