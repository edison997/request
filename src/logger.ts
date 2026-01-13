export const createLogger = (enable?: boolean) => ({
  start(method: string, url: string) {
    if (!enable) return
    console.log(`🚀 ${method} ${url}`)
  },
  success(method: string, url: string, time: number) {
    if (!enable) return
    console.log(`✅ ${method} ${url} ${time}ms`)
  },
  error(method: string, url: string, error: any, time: number) {
    if (!enable) return
    console.error(`❌ ${method} ${url} ${time}ms`, error)
  },
})
