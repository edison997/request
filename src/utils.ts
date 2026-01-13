export const joinUrl = (base: string | undefined, path: string) => {
  if (!base) return path;
  if (!path) return base;
  return `${base.replace(/\/+$/g, "")}/${path.replace(/^\/+/, "")}`;
};

export const normalizeErrorMessage = (error: any): string => {
  if (!error) return "请求失败";
  if (typeof error === "string") return error;
  // 兼容业务 code 抛出的对象或标准 Error 对象
  return error.message || error.msg || error.response?.data?.message || "服务器异常";
};