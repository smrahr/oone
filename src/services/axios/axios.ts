import axios, { type AxiosRequestConfig } from "axios";
import qs from "qs";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10_000,
  paramsSerializer: {
    serialize: (params) => qs.stringify(params),
  },
});

type ApiResponse<T> = {
  data: T;
  pagination: {
    totalCount: number | null;
  };
};

export async function axiosClient<T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig,
): Promise<ApiResponse<T>> {
  const response = await axiosInstance.request<T>({ ...config, ...options });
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

export function isRetriableApiError(error: unknown): boolean {
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return false;

  const status = error.response?.status;
  if (status !== undefined) return status === 408 || status === 423;

  return Boolean(error.request) || error.code === "ERR_NETWORK";
}
