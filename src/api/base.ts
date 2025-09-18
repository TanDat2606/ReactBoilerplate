import { axiosInstance } from "./axiosInstance";

export const apiGet = async <T>(url: string, params?: any) =>
    (await axiosInstance.get<T>(url, { params })).data;

export const apiPost = async <T>(url: string, body?: any) =>
    (await axiosInstance.post<T>(url, body)).data;

export const apiPatch = async <T>(url: string, body?: any) =>
    (await axiosInstance.patch<T>(url, body)).data;

export const apiDelete = async <T>(url: string) =>
    (await axiosInstance.delete<T>(url)).data;
