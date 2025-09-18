import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "@/utils/request";
import { auth } from "@/utils/auth";

type LocationState = { from?: Location };

type LoginResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    name?: string;
  };
};

export default function LoginPage() {
  const { t } = useTranslation("auth");
  const navigate = useNavigate();
  const location = useLocation() as { state?: LocationState };

  const [email, setEmail] = useState("dat@gmail.com");
  const [password, setPassword] = useState("123456");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const data = await api.post<LoginResponse>("/login", {
        email,
        password,
      });

      auth.setToken(data.token);
      auth.setUser(data.user);

      const redirectTo = location.state?.from?.pathname || "/todos";
      navigate(redirectTo, { replace: true });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-sm mx-auto">
      <h1 className="text-2xl font-bold mb-4">{t("login", "Đăng nhập")}</h1>

      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {error}
          </p>
        )}

        <label className="block text-sm">
          <span className="block mb-1">{t("email", "Email")}</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
            placeholder="example@gmail.com"
            required
            autoComplete="email"
            className="w-full px-3 py-2 border rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-sm transition-colors"
          />
        </label>

        <label className="block text-sm">
          <span className="block mb-1">{t("password", "Mật khẩu")}</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
            className="w-full px-3 py-2 border rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-sm transition-colors"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full px-3 py-2 rounded bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-sm font-medium transition-colors hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-60"
        >
          {submitting
            ? t("loggingIn", "Đang đăng nhập…")
            : t("loginBtn", "Đăng nhập")}
        </button>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Demo: email <code>demo@example.com</code> & password{" "}
          <code>123456</code>
        </p>
      </form>
    </section>
  );
}
