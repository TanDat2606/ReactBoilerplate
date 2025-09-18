import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE ?? "/",
    headers: { "Content-Type": "application/json" }
});

axiosInstance.interceptors.response.use(
    (res) => res,
    (err) => {
        return Promise.reject(err);
    }
);
