import { createRequestCore } from './createRequest'
import { createUmiAdapter } from './adapters/umi'
import { createAxiosAdapter } from './adapters/axios'
import { RequestGlobalConfig } from './types'

interface CreateOptions extends RequestGlobalConfig {
  adapterType?: 'umi' | 'axios'
  axiosInstance?: any
}

export const createRequest = (opts: CreateOptions) => {
  const adapter =
    opts.adapterType === 'axios' ? createAxiosAdapter(opts.axiosInstance) : createUmiAdapter()

  return createRequestCore(adapter, opts)
}

// 导出常用类型，方便使用者做类型约束
export * from './types'
export { createRequestCore } from './createRequest'
export { createAxiosAdapter } from './adapters/axios'
export { createUmiAdapter } from './adapters/umi'
export type { HttpAdapter } from './adapters/http'