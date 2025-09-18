import axios from "axios";
import { STORAGE_KEYS, API_BASE_URL } from "./constants";
import { auth } from "./auth";

const instance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  withCredentials: false, // bật true nếu backend dùng cookie session
});

// Gắn token trước mỗi request
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout khi 401 + tránh redirect lặp về /login
instance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      auth.clear(); // xoá token+user & phát sự kiện CHANGED
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    const msg =
      error?.response?.data?.message || error?.message || "Request failed";
    return Promise.reject(new Error(msg));
  }
);

export const api = {
  get: <T>(url: string) => instance.get<T>(url).then((r) => r.data),
  post: <T>(url: string, body?: any) =>
    instance.post<T>(url, body).then((r) => r.data),
  patch: <T>(url: string, body?: any) =>
    instance.patch<T>(url, body).then((r) => r.data),
  del: <T>(url: string) => instance.delete<T>(url).then((r) => r.data),
};
