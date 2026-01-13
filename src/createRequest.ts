import { RequestConfig, RequestGlobalConfig, ResponseData } from "./types";
import { joinUrl, normalizeErrorMessage } from "./utils";
import { addPending, removePending } from "./pending";
import { createLogger } from "./logger";
import { HttpAdapter } from "./adapters/http";

const DEFAULT_BUSINESS_CODES = [409];

export const createRequestCore = (adapter: HttpAdapter, global: RequestGlobalConfig) => {
  const logger = createLogger(global.enableLog);

  const doRequest = async <T>(
    method: string,
    url: string,
    payload?: any,
    config: RequestConfig = {}
  ): Promise<ResponseData<T>> => {
    const start = Date.now();
    const fullUrl = joinUrl(global.baseUrl, url);
    
    const requestConfig: RequestConfig = {
      showError: true,
      throwError: true,
      ...config,
      method,
      url: fullUrl,
      [method === "GET" ? "params" : "data"]: payload,
      headers: {
        ...(config.headers as Record<string, string>),
        ...(global.getToken?.() ? { Authorization: `Bearer ${global.getToken()}` } : {}),
        ...(global.getTenantId?.() ? { "tenant-id": global.getTenantId()! } : {}),
      },
    };

    addPending(requestConfig);
    logger.start(method, fullUrl);

    try {
      const res = await adapter.request(fullUrl, requestConfig);
      removePending(requestConfig);

      if (res.status === 401) global.onUnauthorized?.();

      const responseData = res.data;

      // 业务状态码处理
      if (responseData && typeof responseData === "object" && "code" in responseData) {
        const isSuccess = responseData.code === 200 || responseData.code === 0;
        const isAllowed = (config.businessStatusCodes ?? DEFAULT_BUSINESS_CODES).includes(responseData.code);

        if (isSuccess || isAllowed) {
          logger.success(method, fullUrl, Date.now() - start);
          return responseData;
        }
        throw responseData; 
      }
      return responseData;

    } catch (error: any) {
      removePending(requestConfig);
      const duration = Date.now() - start;

      if (error.name === 'AbortError') {
        return { code: -1, message: 'canceled', data: null as any };
      }

      logger.error(method, fullUrl, error, duration);
      
      const status = error.status || error.response?.status;
      if (status === 401) global.onUnauthorized?.();
      global.onError?.(error);

      // 统一错误提示逻辑：调用外部传入的 onErrorTip
      if (requestConfig.showError) {
        const msg = requestConfig.errorMessage || normalizeErrorMessage(error);
        global.onErrorTip?.(msg, error); // 比如在外面传入 message.error
      }

      if (requestConfig.throwError === false) {
        return {
          code: error.code || status || -1,
          message: normalizeErrorMessage(error),
          data: null as any,
          error
        };
      }
      throw error;
    }
  };

  return {
    get: <T>(url: string, p?: any, c?: RequestConfig) => doRequest<T>("GET", url, p, c),
    post: <T>(url: string, d?: any, c?: RequestConfig) => doRequest<T>("POST", url, d, c),
    put: <T>(url: string, d?: any, c?: RequestConfig) => doRequest<T>("PUT", url, d, c),
    delete: <T>(url: string, d?: any, c?: RequestConfig) => doRequest<T>("DELETE", url, d, c),
  };
};