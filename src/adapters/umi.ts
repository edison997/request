import { extend } from "umi-request";
import { HttpAdapter } from "./http";

export const createUmiAdapter = (): HttpAdapter => {
  const client = extend({ timeout: 60000 });
  return {
    request: async (url, options) => {
      const { data, response } = await client(url, { ...options, getResponse: true });
      return { data, status: response.status, headers: response.headers };
    },
  };
};