import { api } from "@/utils/request";
export const authApi = {
    login: (email: string, password: string) => api.post<{ token: string; user: any }>("/auth/login", { email, password }),
    logout: () => api.post<void>("/auth/logout"),
    me: () => api.get<{ user: any }>("/auth/me"),
};