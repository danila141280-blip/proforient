"use client";

import { use, useState } from "react";
import Link from "next/link";
import tests from "../../../../data/tests.json";

type Question = {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

type Subject = {
  id: string;
  name: string;
  questions: Question[];
};

type Exam = {
  title: string;
  subjects: Subject[];
};

const allTests = tests as Record<string, Exam>;

export default function TestPage({
  params,
}: {
  params: Promise<{ exam: string; subject: string }>;
}) {
  const { exam: examId, subject: subjectId } = use(params);
  const exam = allTests[examId];
  const subject = exam?.subjects.find((s) => s.id === subjectId);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!exam || !subject) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-slate-600 dark:text-slate-300">Тест не найден.</p>
        <Link href="/tests" className="text-blue-600 underline mt-2 inline-block">
          ← К списку пробников
        </Link>
      </main>
    );
  }

  const total = subject.questions.length;
  const answered = Object.keys(answers).length;
  const correctCount = subject.questions.filter(
    (q) => answers[q.id] === q.correct
  ).length;

  const handleSelect = (qid: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qid]: optionIndex }));
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4">
        <Link href="/tests" className="text-sm text-blue-600 dark:text-blue-400">
          ← К списку пробников
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        {exam.title} — {subject.name}
      </h1>

      {!submitted && (
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Отвечено: {answered} из {total}
        </p>
      )}

      <div className="mt-6 space-y-5">
        {subject.questions.map((q, idx) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correct;

          return (
            <section
              key={q.id}
              className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800"
            >
              <div className="font-medium text-slate-900 dark:text-white">
                {idx + 1}. {q.question}
              </div>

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

              {submitted && (
                <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-sm">
                  <div
                    className={
                      isCorrect
                        ? "font-semibold text-emerald-600 dark:text-emerald-400"
                        : "font-semibold text-red-600 dark:text-red-400"
                    }
                  >
                    {isCorrect ? "✅ Верно" : "❌ Неверно"}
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