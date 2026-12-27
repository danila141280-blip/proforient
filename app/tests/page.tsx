import Link from "next/link";
import egeMath from "../../data/tests/ege-math.json";
import egeRussian from "../../data/tests/ege-russian.json";
import egePhysics from "../../data/tests/ege-physics.json";
import egeInformatics from "../../data/tests/ege-informatics.json";

type Subject = {
  id: string;
  name: string;
  questions: unknown[];
};

const subjects: Subject[] = [
  egeMath as Subject,
  egeRussian as Subject,
  egePhysics as Subject,
  egeInformatics as Subject,
];

export default function TestsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4">
        <Link href="/" className="text-sm text-blue-600 dark:text-blue-400">
          ← На главную
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Пробники
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Выбери предмет — в конце увидишь результат и разбор.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {subjects.map((s) => (
          <Link
            key={s.id}
            href={`/tests/ege/${s.id}`}
            className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition"
          >
            <div className="font-semibold text-slate-900 dark:text-white">
              {s.name}
            </div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {s.questions.length} вопросов
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
