import {OrbitYao, type Envelope} from '../sdk/node/index.mjs'
import {demo} from '../sdk/node/demo.mjs'
const input = {local:'2024-03-12T23:30',zone:'Asia/Shanghai',sex:'MALE'}
const v1: Envelope = await new OrbitYao().calculate('bazi',input)
const v2: Envelope<'v2'> = await new OrbitYao({apiVersion:'v2'}).calculate('bazi',input,'chart',{profile:'bazi.zichu.v1'})
const actual: '1' = v2.profile.version
const chartVersion: 'v1' = v1.apiVersion
const pair = demo('bazi_zichu_v2')
if(pair.response.apiVersion==='v2') { const version: '1'=pair.response.profile.version; void version }
// @ts-expect-error A default v1 client cannot take an explicit profile.
new OrbitYao().calculate('bazi',input,'chart',{profile:'bazi.zichu.v1'})
// @ts-expect-error Reject invalid profile identifiers in typed clients.
new OrbitYao({apiVersion:'v2'}).calculate('bazi',input,'chart',{profile:'wrong'})
// @ts-expect-error An explicit v2 type requires the runtime version option.
new OrbitYao<'v2'>()
// @ts-expect-error Contextually typed v2 cannot silently construct a default v1 client.
const assigned: OrbitYao<'v2'> = new OrbitYao()
const explicit: OrbitYao<'v2'> = new OrbitYao<'v2'>({apiVersion:'v2'})
const explicitAssigned: OrbitYao<'v2'> = new OrbitYao({apiVersion:'v2'})
void explicit; void explicitAssigned; void assigned; void actual; void chartVersion
const extended: import('../sdk/node/index.mjs').ProfileId[] = [
  'bazi.common-calendar.v1', 'qimen.zichu.v1', 'qimen.common-rotating.v1', 'liuren.branch-depth.v1'
]
void extended
