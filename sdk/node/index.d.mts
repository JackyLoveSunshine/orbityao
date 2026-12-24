export type Engine = 'bazi' | 'ziwei' | 'qimen' | 'meihua' | 'liuren' | 'liuyao'
export type Tool = 'book' | 'castTime' | 'chart' | 'clock' | 'coins' | 'coins2' | 'count' | 'cycle' | 'fly' | 'knife' | 'ox' | 'qin' | 'software' | 'stalk' | 'stars' | 'tone'
export interface ChartTable { title: string, rows: string[][] }
export interface Envelope {
  apiVersion: 'v1'
  mode: 'STUDY' | 'CHART'
  engine: Engine
  tool?: Tool
  requestId: string
  result: { chart?: Record<string, unknown>, sections: ChartTable[], professional?: ChartTable[] }
}
export declare class OrbitYaoError extends Error {
  readonly status: number
  readonly code: string
  readonly requestId?: string
  readonly retryAfter: string | null
}
export declare class OrbitYao {
  constructor(options?: {environment?: 'sandbox' | 'production'})
  calculate(engine: Engine, input: Record<string, unknown>, tool?: Tool): Promise<Envelope>
}
