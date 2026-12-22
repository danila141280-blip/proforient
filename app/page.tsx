"use client";

import { useState } from "react";
import universities from "../data/universities.json";
import AdSlot from "../components/AdSlot";

type Program = {
  code: string;
  name: string;
  score: number | null;
  budget: boolean;
};

type University = {
  name: string;
  city: string;
  type: string;
  avgEge: number | null;
  programs: Program[];
  subjects: string[];
  source: string;
};

const allUniversities: University[] = universities as University[];

export default function Home() {
  const [score, setScore] = useState<string>("");
  const [type, setType] = useState<string>("все");
  const [city, setCity] = useState<string>("все");
  const [results, setResults] = useState<University[] | null>(null);

  const handleSearch = () => {
    const num = parseInt(score, 10);
    if (isNaN(num)) {
      setResults(allUniversities);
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
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Proforient
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Куда поступить в Москве и Московской области
        </p>
      </header>

      <section className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Сумма баллов ЕГЭ / пробников
            </label>
            <input
              type="number"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Например, 220"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Тип
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-blue-500"
            >
              <option value="все">Все</option>
              <option value="вуз">Вузы</option>
              <option value="колледж">Колледжи</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Регион
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-blue-500"
            >
              <option value="все">Все</option>
              <option value="Москва">Москва</option>
              <option value="Московская область">Московская область</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition"
        >
          Подобрать
        </button>
      </section>

      <AdSlot />

      {results !== null && (
        <section className="mt-6 space-y-4">
          {results.length === 0 ? (
            <p className="text-center text-slate-500">
              Ничего не найдено. Попробуйте изменить баллы или фильтры.
            </p>
          ) : (
            results.map((u) => (
              <div
                key={u.name}
                className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {u.name}
                  </h2>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                    {u.type}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">{u.city}</p>

                <div className="mt-3 space-y-2">
                  {u.programs.map((p) => (
                    <div
                      key={p.code}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"
                    >
                      <div>
                        <span className="font-medium text-slate-800">
                          {p.name}
                        </span>
                        <span className="ml-2 text-xs text-slate-400">
                          {p.code}
                        </span>
                      </div>
                      <div className="text-right">
                        {p.score != null && (
                          <div className="font-semibold text-blue-600">
                            {u.type === "колледж" ? `ср. ${p.score}` : p.score}
                          </div>
                        )}
                        {p.budget && (
                          <div className="text-xs text-emerald-600">бюджет</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      )}

      <footer className="mt-10 text-center text-xs text-slate-400">
        Данные справочные, уточняйте на официальных сайтах учебных заведений.
      </footer>
    </main>
  );
}
