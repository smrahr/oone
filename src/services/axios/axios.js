import axios from "axios";
import qs from "qs";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10_000,
  paramsSerializer: {
    serialize: (params) => qs.stringify(params),
  },
});

export async function axiosClient(config, options) {
  const response = await axiosInstance.request({ ...config, ...options });
  const totalCountHeader = response.headers["x-total-count"];
  const totalCount =
    typeof totalCountHeader === "string" && totalCountHeader.trim() !== ""
      ? Number(totalCountHeader)
      : null;

  return {
    data: response.data,
    pagination: {
      totalCount:
        totalCount !== null && Number.isSafeInteger(totalCount) && totalCount >= 0
          ? totalCount
          : null,
    },
  };
}

export function isRetriableApiError(error) {
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return false;

  const status = error.response?.status;
  if (status !== undefined) return status === 408 || status === 423;

  return Boolean(error.request) || error.code === "ERR_NETWORK";
}
