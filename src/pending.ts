import { RequestConfig } from "./types";

const pendingMap = new Map<string, AbortController>();

const getPendingKey = (config: RequestConfig) => {
  return [config.method, config.url, JSON.stringify(config.params), JSON.stringify(config.data)].join("&");
};

export const addPending = (config: RequestConfig) => {
  if (!config.cancelDuplicate) return;
  const key = getPendingKey(config);
  if (pendingMap.has(key)) {
    pendingMap.get(key)?.abort();
  }
  const controller = new AbortController();
  config.signal = controller.signal;
  pendingMap.set(key, controller);
};

export const removePending = (config: RequestConfig) => {
  if (!config.cancelDuplicate) return;
  pendingMap.delete(getPendingKey(config));
};