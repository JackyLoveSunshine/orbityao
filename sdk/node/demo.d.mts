import type {Envelope} from './index.mjs'
export declare function listDemos(): string[]
export declare function demo(id: string): {
  path: string
  request: {apiVersion: 'v1', mode: 'CHART' | 'STUDY', input: Record<string, unknown>}
  response: Envelope
}
