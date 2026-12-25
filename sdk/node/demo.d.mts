import type {ApiVersion, Envelope, ProfileId} from './index.mjs'
export declare function listDemos(): string[]
export declare function demo(id: string): {
  path: string
  request: {apiVersion: ApiVersion, mode: 'CHART' | 'STUDY', input: Record<string, unknown>, profile?: ProfileId}
  response: Envelope<ApiVersion>
}
