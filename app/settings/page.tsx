"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "../../components/ThemeToggle";

const translations = {
  ru: {
    title: "Настройки",
    language: "Язык",
    theme: "Тема",
    back: "На главную",
    ruLabel: "Русский",
    enLabel: "English",
    themeLight: "Светлая",
    themeDark: "Тёмная",
  },
  en: {
    title: "Settings",
    language: "Language",
    theme: "Theme",
    back: "Home",
    ruLabel: "Русский",
    enLabel: "English",
    themeLight: "Light",
    themeDark: "Dark",
  },
};

export default function SettingsPage() {
  const [lang, setLang] = useState<"ru" | "en">("ru");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ru") setLang(saved);
  }, []);

  const changeLang = (next: "ru" | "en") => {
    setLang(next);
    localStorage.setItem("lang", next);
  };

  const t = translations[lang];

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.title}
        </h1>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200"
        >
          {t.back}
        </Link>
      </header>

      <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800 space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {t.language}
          </h2>
          <div className="flex gap-3">
            <button
              onClick={() => changeLang("ru")}
              className={`rounded-xl px-4 py-2 text-sm font-medium border transition ${
                lang === "ru"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
              }`}
            >
              {t.ruLabel}
            </button>
            <button
              onClick={() => changeLang("en")}
              className={`rounded-xl px-4 py-2 text-sm font-medium border transition ${
                lang === "en"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700"
              }`}
            >
              {t.enLabel}
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {t.theme}
          </h2>
          <ThemeToggle />
        </div>
      </section>
    </main>
  );
}