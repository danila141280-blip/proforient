"use client";

import { useState } from "react";
import Link from "next/link";
import universities from "../data/universities.json";
import AdSlot from "../components/AdSlot";
import ThemeToggle from "../components/ThemeToggle";

type Program = {
  code: string;
  name: string;
  score: number | null;
  budget: boolean;
};

type University = {
  name: string;
  city: string;
  address?: string;
  rating?: number;
  places?: number;
  type: string;
  avgEge: number | null;
  programs: Program[];
  subjects: string[];
  source: string;
};

const allUniversities: University[] = universities as University[];

const cities = [
  "все",
  ...Array.from(new Set(allUniversities.map((u) => u.city))),
];

export default function Home() {
  const [score, setScore] = useState<string>("");
  const [type, setType] = useState<string>("все");
  const [city, setCity] = useState<string>("все");
  const [results, setResults] = useState<University[] | null>(null);

  const handleSearch = () => {
    const num = parseInt(score, 10);
    if (isNaN(num)) {
      const filteredByCityAndType = allUniversities.filter((u) => {
        const typeOk = type === "все" || u.type === type;
        const cityOk = city === "все" || u.city === city;
        return typeOk && cityOk;
      });
      setResults(filteredByCityAndType);
      return;
    }

    const filtered = allUniversities.filter((u) => {
      const typeOk = type === "все" || u.type === type;
      const cityOk = city === "все" || u.city === city;
      if (!typeOk || !cityOk) return false;

      return u.programs.some((p) => {
        if (p.score == null) return true;
        if (u.type === "колледж") return true;
        return num >= p.score - 40;
      });
    });

    setResults(filtered);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <header className="mb-6 flex items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            ПрофПуть
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Твой путь к профессии и поступлению
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/tests"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200"
          >
            📝
          </Link>
          <Link
            href="/settings"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200"
          >
            ⚙️
          </Link>
          <Link
            href="/subscribe"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200"
          >
            💎
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Сумма баллов ЕГЭ / пробников
            </label>
            <input
              type="number"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Например, 220"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-base text-slate-900 dark:text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Тип
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-base text-slate-900 dark:text-white outline-none focus:border-blue-500"
            >
              <option value="все">Все</option>
              <option value="вуз">Вузы</option>
              <option value="колледж">Колледжи</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Город / регион
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-base text-slate-900 dark:text-white outline-none focus:border-blue-500"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c === "все" ? "Все" : c}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition"
            >
              Подобрать
            </button>
          </div>
        </div>
      </section>

      <AdSlot />

      {results !== null && (
        <section className="mt-6 space-y-4">
          {results.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-slate-400">
              Ничего не найдено. Попробуйте изменить баллы или фильтры.
            </p>
          ) : (
            results.map((u) => {
              const rating = u.rating ?? 4.0;
              const fullStars = Math.round(rating);

              return (
                <div
                  key={u.name}
                  className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {u.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {u.type}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {u.city}
                  </p>

                  {u.address && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Адрес: {u.address}
                    </p>
                  )}

                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < fullStars
                            ? "text-yellow-400"
                            : "text-slate-300 dark:text-slate-600"
                        }
                      >
                        ★
                      </span>
                    ))}
                    <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">
                      {rating.toFixed(1)} / 5
                    </span>
                  </div>

                  {u.subjects.length > 0 && (
                    <div className="mt-3">
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        Что сдавать
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {u.subjects.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-blue-50 dark:bg-blue-900/40 px-3 py-1 text-xs text-blue-700 dark:text-blue-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-3 space-y-2">
                    {u.programs.length === 0 ? (
                      <p className="text-sm text-slate-400">
                        Программы уточняются
                      </p>
                    ) : (
                      u.programs.map((p) => (
                        <div
                          key={p.code}
                          className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                        >
                          <div>
                            <span className="font-medium text-slate-800 dark:text-slate-100">
                              {p.name}
                            </span>
                            <span className="ml-2 text-xs text-slate-400">
                              {p.code}
                            </span>
                          </div>
                          <div className="text-right">
                            {p.score != null && (
                              <div className="font-semibold text-blue-600 dark:text-blue-400">
                                {u.type === "колледж"
                                  ? `ср. ${p.score}`
                                  : p.score}
                              </div>
                            )}
                            {p.budget && (
                              <div className="text-xs text-emerald-600 dark:text-emerald-400">
                                бюджет
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })
          )}
        </section>
      )}

      <section className="mt-8 rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Как это работает
        </h2>
        <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside">
          <li>Введи сумму баллов ЕГЭ или пробников.</li>
          <li>Выбери тип (вуз или колледж) и город.</li>
          <li>Нажми «Подобрать» — увидишь варианты с проходными баллами.</li>
          <li>Уточняй данные на официальных сайтах учебных заведений.</li>
        </ol>
      </section>

      <section className="mt-4 rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Что сдавать: памятка
        </h2>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
          <li>IT и инженерия: математика, информатика/физика, русский.</li>
          <li>Медицина: биология, химия, русский.</li>
          <li>Экономика и управление: математика, обществознание, русский.</li>
          <li>Педагогика и психология: обществознание, биология/русский.</li>
          <li>Журналистика и филология: русский, литература, иностранный.</li>
        </ul>
      </section>

      <footer className="mt-10 text-center text-xs text-slate-400 dark:text-slate-500">
        Данные справочные, уточняйте на официальных сайтах учебных заведений.
      </footer>
    </main>
  );
}
