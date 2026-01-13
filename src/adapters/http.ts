import { RequestConfig, AdapterResponse } from '../types'

export interface HttpAdapter {
  request: (url: string, options: RequestConfig) => Promise<AdapterResponse>
}
