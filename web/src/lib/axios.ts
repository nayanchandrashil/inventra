import axios, { AxiosError } from "axios";
import type { InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  withCredentials: true,
});

let isAdminRefreshing = false;
let isCashierRefreshing = false;

interface FailedRequest {
  resolve: (token: string | null) => void;
  reject: (error: any) => void;
}

let adminFailedQueue: FailedRequest[] = [];
let cashierFailedQueue: FailedRequest[] = [];

const processAdminQueue = (error: any, token: string | null = null) => {
  adminFailedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  adminFailedQueue = [];
};

const processCashierQueue = (error: any, token: string | null = null) => {
  cashierFailedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  cashierFailedQueue = [];
};

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as CustomAxiosRequestConfig;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (originalRequest.url?.includes("/auth/refresh") || originalRequest.url?.includes("/login")) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      const isAdminApi = originalRequest.url?.includes("/admin");

      if (isAdminApi) {
        if (isAdminRefreshing) {
          return new Promise((resolve, reject) => {
            adminFailedQueue.push({ resolve, reject });
          })
            .then(() => api(originalRequest))
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isAdminRefreshing = true;

        try {
          await axios.post(`${api.defaults.baseURL}/admin/auth/refresh`, {}, { withCredentials: true });
          isAdminRefreshing = false;
          processAdminQueue(null);
          return api(originalRequest);
        } catch (refreshError) {
          isAdminRefreshing = false;
          processAdminQueue(refreshError);
          localStorage.removeItem("admin-storage");
          return Promise.reject(refreshError);
        }
      } else {
        if (isCashierRefreshing) {
          return new Promise((resolve, reject) => {
            cashierFailedQueue.push({ resolve, reject });
          })
            .then(() => api(originalRequest))
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isCashierRefreshing = true;

        try {
          await axios.post(`${api.defaults.baseURL}/auth/refresh`, {}, { withCredentials: true });
          isCashierRefreshing = false;
          processCashierQueue(null);
          return api(originalRequest);
        } catch (refreshError) {
          isCashierRefreshing = false;
          processCashierQueue(refreshError);
          localStorage.removeItem("cashier-storage");
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  },
);

export default api;
