export type Engine = 'bazi' | 'ziwei' | 'qimen' | 'meihua' | 'liuren' | 'liuyao'
export type Tool = 'book' | 'castTime' | 'chart' | 'clock' | 'coins' | 'coins2' | 'count' | 'cycle' | 'fly' | 'knife' | 'ox' | 'qin' | 'software' | 'stalk' | 'stars' | 'tone'
export type ApiVersion = 'v1' | 'v2'
export type ProfileId = `${Engine}.standard.v1` | 'bazi.zichu.v1' | 'bazi.common.v1' | 'ziwei.software.v1' | 'qimen.qin-chart.v1' |
  'bazi.common-calendar.v1' | 'qimen.zichu.v1' | 'qimen.common-rotating.v1' | 'liuren.branch-depth.v1' |
  'ziwei.stars.v1' | 'ziwei.fly.v1' | 'qimen.qin.v1' | 'qimen.cycle.v1' |
  `meihua.${'count' | 'tone' | 'knife' | 'ox'}.v1` | `liuren.${'book' | 'clock'}.v1` |
  `liuyao.${'count' | 'tone' | 'knife' | 'ox' | 'coins' | 'coins2' | 'stalk' | 'castTime'}.v1`
export interface ChartTable { title: string, rows: string[][] }
export type Branch = 'ZI' | 'CHOU' | 'YIN' | 'MAO' | 'CHEN' | 'SI' | 'WU' | 'WEI' | 'SHEN' | 'YOU' | 'XU' | 'HAI'
type Sex = 'MALE' | 'FEMALE'
type Six<T> = [T, T, T, T, T, T]
type Line = 1 | 2 | 3 | 4 | 5 | 6
type Hexagram = {name: string, lines: Six<0 | 1>}
type StarPair = {star: string, carriedStem: string}
type PalaceLayer = string | null | [StarPair, StarPair]
type LocalTime = {local: string, zone: string}

/** Standard chart inputs. Use "satisfies" at the input definition for stricter checks. */
export interface ChartInputs {
  bazi: LocalTime & {sex?: Sex, query?: string}
  ziwei: (LocalTime & {sex: Sex}) | {
    birthYearGanzhi: string, originalMonth: number, birthDay: number,
    isLeapMonth: boolean, hourBranch: Branch, sexForRule: Sex
  }
  qimen: LocalTime
  meihua: LocalTime
  liuren: {dayGanzhi: string, hourBranch: Branch, monthGeneralBranch: Branch, light?: 'DAY' | 'NIGHT'}
  liuyao: {
    rawLinesBottomUp: Six<6 | 7 | 8 | 9>,
    target?: 'PARENT' | 'CHILD' | 'WEALTH' | 'OFFICER_GHOST' | 'SIBLING'
  } & ({month: Branch, day: string} | {month?: never, day?: never})
}
export type ZiweiSoftwareInput = LocalTime & {sex: Sex, query: string}
export type QimenQinChartInput = LocalTime & {table: 'A' | 'B', month: number}

export interface Charts {
  bazi: {year: string, month: string, day: string, hour: string}
  ziwei: {
    ming: Branch, shen: Branch, bureau: number,
    palaces: {branch: Branch, name: string, stars: string[]}[]
  }
  qimen: {
    dun: 'YIN' | 'YANG', ju: number,
    palaces: {
      palace: number, earthStem: string | null, heavenStem: PalaceLayer,
      star: PalaceLayer, door: string | null, deity: string | null
    }[]
  }
  meihua: {original: Hexagram, changed: Hexagram, movingLine: Line}
  liuren: {
    lessons: {lower: string, upper: Branch}[],
    transmissions: {initial: Branch, middle: Branch, final: Branch}[]
  }
  liuyao: {original: Hexagram, changed: Hexagram | null, movingLines: Line[]}
}

interface BaseEnvelope<V extends ApiVersion> {
  apiVersion: V
  mode: 'STUDY' | 'CHART'
  engine: Engine
  tool?: Tool
  requestId: string
  result: { chart?: Record<string, unknown>, sections: ChartTable[], professional?: ChartTable[] }
}
export type Envelope<V extends ApiVersion = 'v1'> = V extends 'v2' ? BaseEnvelope<V> & {profile: {id: ProfileId, version: '1'}} : BaseEnvelope<V>
export type ChartEnvelope<E extends Engine, V extends ApiVersion = 'v1'> =
  E extends Engine ? V extends ApiVersion ? Omit<Envelope<V>, 'engine' | 'mode' | 'result'> & {
    engine: E
    mode: 'CHART'
    result: {chart: Charts[E], sections: ChartTable[], professional: ChartTable[]}
  } : never : never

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
  calculate<E extends Engine>(engine: E, input: Record<string, unknown>, tool?: 'chart',
    options?: V extends 'v2' ? {profile?: ProfileId} : {profile?: never}): Promise<ChartEnvelope<E, V>>
  calculate(engine: Engine, input: Record<string, unknown>, tool?: Tool,
    options?: V extends 'v2' ? {profile?: ProfileId} : {profile?: never}): Promise<Envelope<V>>
}
