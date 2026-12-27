"use client";

import { use, useState } from "react";
import Link from "next/link";
import egeMath from "../../../../data/tests/ege-math.json";
import egeRussian from "../../../../data/tests/ege-russian.json";
import egePhysics from "../../../../data/tests/ege-physics.json";
import egeInformatics from "../../../../data/tests/ege-informatics.json";

type Question = {
  id: number;
  type: "choice" | "input";
  question: string;
  options?: string[];
  correct?: number;
  answer?: string;
  explanation: string;
};

type Subject = {
  id: string;
  name: string;
  questions: Question[];
};

const subjects: Record<string, Subject> = {
  math: egeMath as Subject,
  russian: egeRussian as Subject,
  physics: egePhysics as Subject,
  informatics: egeInformatics as Subject,
};

const normalize = (s: string) =>
  s.trim().toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ");

export default function TestPage({
  params,
}: {
  params: Promise<{ exam: string; subject: string }>;
}) {
  const { subject } = use(params);
  const data = subjects[subject];

  const [answers, setAnswers] = useState<Record<number, string | number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!data) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-slate-600 dark:text-slate-300">Тест не найден.</p>
        <Link href="/tests" className="text-blue-600 underline mt-2 inline-block">
          ← К списку пробников
        </Link>
      </main>
    );
  }

  const total = data.questions.length;
  const answered = Object.keys(answers).length;

  const isCorrect = (q: Question) => {
    if (q.type === "choice") return answers[q.id] === q.correct;
    return normalize(String(answers[q.id] ?? "")) === normalize(String(q.answer ?? ""));
  };

  const correctCount = data.questions.filter(isCorrect).length;

  const handleSelect = (qid: number, value: string | number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4">
        <Link href="/tests" className="text-sm text-blue-600 dark:text-blue-400">
          ← К списку пробников
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        ЕГЭ — {data.name}
      </h1>

      {!submitted && (
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Отвечено: {answered} из {total}
        </p>
      )}

      <div className="mt-6 space-y-5">
        {data.questions.map((q, idx) => {
          const selected = answers[q.id];
          const correct = isCorrect(q);

          return (
            <section
              key={q.id}
              className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800"
            >
              <div className="font-medium text-slate-900 dark:text-white">
                {idx + 1}. {q.question}
              </div>

              {q.type === "choice" && q.options ? (
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, i) => {
                    const chosen = selected === i;
                    let cls =
                      "block w-full text-left rounded-xl border px-3 py-2 text-sm transition";

                    if (!submitted) {
                      cls += chosen
                        ? " border-blue-500 bg-blue-50 dark:bg-blue-900/40 text-blue-800 dark:text-blue-100"
                        : " border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400";
                    } else {
                      if (i === q.correct) {
                        cls +=
                          " border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-100";
                      } else if (chosen) {
                        cls +=
                          " border-red-500 bg-red-50 dark:bg-red-900/40 text-red-800 dark:text-red-100";
                      } else {
                        cls +=
                          " border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => handleSelect(q.id, i)}
                        disabled={submitted}
                        className={cls}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3">
                  <input
                    type="text"
                    value={String(selected ?? "")}
                    onChange={(e) => handleSelect(q.id, e.target.value)}
                    disabled={submitted}
                    placeholder="Введите ответ"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {submitted && (
                <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-sm">
                  <div
                    className={
                      correct
                        ? "font-semibold text-emerald-600 dark:text-emerald-400"
                        : "font-semibold text-red-600 dark:text-red-400"
                    }
                  >
                    {correct ? "✅ Верно" : "❌ Неверно"}
                  </div>
                  <div className="mt-1 text-slate-600 dark:text-slate-300">
                    {q.explanation}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={answered < total}
          className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {answered < total
            ? `Ответь на все вопросы (${answered}/${total})`
            : "Проверить результат"}
        </button>
      ) : (
        <section className="mt-6 rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Результат: {correctCount} из {total}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Правильных ответов: {correctCount}. Ошибок: {total - correctCount}.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-white font-semibold hover:bg-blue-700 transition"
            >
              Пройти ещё раз
            </button>
            <Link
              href="/tests"
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-center text-slate-700 dark:text-slate-200"
            >
              К списку пробников
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}