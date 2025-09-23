import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation("home");

  return (
    <section className="space-y-6 ">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-slate-600 dark:text-slate-300">{t("welcome")}</p>

      <div className="rounded border p-4 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 transition-colors">
        <h2 className="font-semibold mb-2">{t("quickStart")}</h2>
        <ul className="list-disc ml-5 text-sm space-y-1">
          <li>{t("tip1")}</li>
          <li>{t("tip2")}</li>
        </ul>
      </div>
    </section>
  );
}
