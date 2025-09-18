// src/utils/auth.ts
import { STORAGE_KEYS } from "./constants";

export const AUTH_EVENTS = { CHANGED: "auth:changed" } as const;
const emit = () => window.dispatchEvent(new Event(AUTH_EVENTS.CHANGED));

export const auth = {
  getToken: () => localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
  setToken: (t: string) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, t);
    emit();
  },
  setUser: (u: any) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(u));
    emit();
  },
  getUser: () => {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    return raw ? JSON.parse(raw) : null;
  },
  clear: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    emit();
  },
  isLoggedIn: () => !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
};
