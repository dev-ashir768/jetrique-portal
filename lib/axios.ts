import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_ENDPOINTS, PUBLIC_ROUTES, STORAGE_KEYS } from "./constants";
import Cookies from "js-cookie";
// import { AuthServices } from "@/services/auth.services";
// import { useAuthStore } from "@/store/auth.store";

// ─── Axios Instance ──────────────────────────────────────
const axiosInstance: AxiosInstance = axios.create({
  // baseURL: "http://localhost:4000/api/v1",
  // process.env.NEXT_PUBLIC_API_BASE_URL! +
  // process.env.NEXT_PUBLIC_API_ROUTE! +
  // process.env.NEXT_PUBLIC_API_VERSION!,
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL! +
    process.env.NEXT_PUBLIC_API_ROUTE! +
    process.env.NEXT_PUBLIC_API_VERSION!,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ─── Request Interceptor ─────────────────────────────────
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== "undefined") {
      const token = Cookies.get(STORAGE_KEYS.TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Token Refresh Logic ─────────────────────────────────
// let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

console.log(processQueue, "processQueue");

// ─── Response Interceptor ────────────────────────────────
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      const storedRefreshToken = Cookies.get(STORAGE_KEYS.REFRESH_TOKEN);

      if (!storedRefreshToken) {
        if (typeof window !== "undefined") {
          Cookies.remove(STORAGE_KEYS.TOKEN);
          Cookies.remove(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
          window.location.href = PUBLIC_ROUTES.AUTH.LOGIN;
        }
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.post(
          process.env.NEXT_PUBLIC_API_BASE_URL! +
            process.env.NEXT_PUBLIC_API_ROUTE! +
            process.env.NEXT_PUBLIC_API_VERSION! +
            API_ENDPOINTS.AUTH.REFRESH,
          { refreshToken: storedRefreshToken },
        );

        const newAccessToken = data.data[0].accessToken;
        const newRefreshToken = data.data[0].refreshToken;

        Cookies.set(STORAGE_KEYS.TOKEN, newAccessToken);
        Cookies.set(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        if (typeof window !== "undefined") {
          Cookies.remove(STORAGE_KEYS.TOKEN);
          Cookies.remove(STORAGE_KEYS.REFRESH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
          window.location.href = PUBLIC_ROUTES.AUTH.LOGIN;
        }
        return Promise.reject(refreshError);
      }
    }

    if (error.response?.status === 500) {
      console.error("Server Error");
    }

    return Promise.reject(error);
  },
);

// ─── Type-safe Helpers ───────────────────────────────────
export async function apiGet<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await axiosInstance.get<T>(url, config);
  return data;
}

export async function apiPost<T, D = unknown>(
  url: string,
  payload?: D,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await axiosInstance.post<T>(url, payload, config);
  return data;
}

export async function apiPut<T, D = unknown>(
  url: string,
  payload?: D,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await axiosInstance.put<T>(url, payload, config);
  return data;
}

export async function apiPatch<T, D = unknown>(
  url: string,
  payload?: D,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await axiosInstance.patch<T>(url, payload, config);
  return data;
}

export async function apiDelete<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const { data } = await axiosInstance.delete<T>(url, config);
  return data;
}

export default axiosInstance;
