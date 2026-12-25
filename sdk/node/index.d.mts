export type Engine = 'bazi' | 'ziwei' | 'qimen' | 'meihua' | 'liuren' | 'liuyao'
export type Tool = 'book' | 'castTime' | 'chart' | 'clock' | 'coins' | 'coins2' | 'count' | 'cycle' | 'fly' | 'knife' | 'ox' | 'qin' | 'software' | 'stalk' | 'stars' | 'tone'
export type ApiVersion = 'v1' | 'v2'
export type ProfileId = `${Engine}.standard.v1` | 'bazi.zichu.v1' | 'bazi.common.v1' | 'ziwei.software.v1' | 'qimen.qin-chart.v1' |
  'bazi.common-calendar.v1' | 'qimen.zichu.v1' | 'qimen.common-rotating.v1' | 'liuren.branch-depth.v1' |
  'ziwei.stars.v1' | 'ziwei.fly.v1' | 'qimen.qin.v1' | 'qimen.cycle.v1' |
  `meihua.${'count' | 'tone' | 'knife' | 'ox'}.v1` | `liuren.${'book' | 'clock'}.v1` |
  `liuyao.${'count' | 'tone' | 'knife' | 'ox' | 'coins' | 'coins2' | 'stalk' | 'castTime'}.v1`
export interface ChartTable { title: string, rows: string[][] }
interface BaseEnvelope<V extends ApiVersion> {
  apiVersion: V
  mode: 'STUDY' | 'CHART'
  engine: Engine
  tool?: Tool
  requestId: string
  result: { chart?: Record<string, unknown>, sections: ChartTable[], professional?: ChartTable[] }
}
export type Envelope<V extends ApiVersion = 'v1'> = V extends 'v2' ? BaseEnvelope<V> & {profile: {id: ProfileId, version: '1'}} : BaseEnvelope<V>
export declare class OrbitYaoError extends Error {
  readonly status: number
  readonly code: string
  readonly requestId?: string
  readonly retryAfter: string | null
}
export declare class OrbitYao<V extends ApiVersion = 'v1'> {
  constructor(...args: V extends 'v1'
    ? [options?: {environment?: 'sandbox' | 'production', apiVersion?: V}]
    : [options: {environment?: 'sandbox' | 'production', apiVersion: V}])
  calculate(engine: Engine, input: Record<string, unknown>, tool?: Tool,
    options?: V extends 'v2' ? {profile?: ProfileId} : {profile?: never}): Promise<Envelope<V>>
}
