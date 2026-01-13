import { AxiosInstance } from "axios";
import { HttpAdapter } from "./http";

export const createAxiosAdapter = (instance: AxiosInstance): HttpAdapter => {
  return {
    request: async (url, options) => {
      const res = await instance.request({
        url,
        method: options.method,
        params: options.params,
        data: options.data,
        headers: options.headers as any,
        signal: options.signal,
      });
      return { data: res.data, status: res.status, headers: res.headers };
    },
  };
};