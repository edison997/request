import type { RequestOptionsInit } from "umi-request";

export interface ResponseData<T = any> {
  code: number;
  message: string;
  data: T;
  error?: any;
}

export interface AdapterResponse<T = any> {
  data: T;
  status: number;
  headers?: any;
}

export interface RequestConfig extends Omit<RequestOptionsInit, 'data' | 'params'> {
  data?: any;
  params?: any;
  errorMessage?: string;
  showError?: boolean; 
  throwError?: boolean;
  businessStatusCodes?: number[];
  enableLog?: boolean;
  cancelDuplicate?: boolean;
}

export interface RequestGlobalConfig {
  baseUrl?: string;
  getToken?: () => string | null;
  getTenantId?: () => string | null;
  onUnauthorized?: () => void;
  // 关键改动：通过回调处理错误提示，不再内置 antd
  onErrorTip?: (message: string, error: any) => void; 
  onError?: (error: any) => void;
  enableLog?: boolean;
}