import Link from "next/link";
import universities from "../../../data/universities.json";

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
  photo?: string;
  rating?: number;
  places?: number;
  type: string;
  avgEge: number | null;
  programs: Program[];
  subjects: string[];
  source: string;
};

const allUniversities: University[] = universities as University[];

export default async function InstitutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = parseInt(slug, 10);
  const institution = Number.isNaN(index) ? undefined : allUniversities[index];

  if (!institution) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-slate-600 dark:text-slate-300">
          Учебное заведение не найдено.
        </p>
        <Link href="/" className="text-blue-600 underline mt-2 inline-block">
          На главную
        </Link>
      </main>
    );
  }

  const rating = institution.rating ?? 4.0;
  const fullStars = Math.round(rating);

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4">
        <Link href="/" className="text-sm text-blue-600 dark:text-blue-400">
          ← Назад
        </Link>
      </div>

      <section className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="relative h-48 w-full">
          {institution.photo ? (
            <img
              src={institution.photo}
              alt={institution.name}
              className="h-48 w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
          ) : null}

          <div
            className="h-48 w-full items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white"
            style={{ display: institution.photo ? "none" : "flex" }}
          >
            <span className="text-4xl font-bold">
              {institution.name.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {institution.name}
            </h1>
            <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300">
              {institution.type}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {institution.city}
          </p>

          {institution.address && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Адрес: {institution.address}
            </p>
          )}

          <div className="mt-3 flex items-center gap-1">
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
            <span className="ml-2 text-sm text-slate-600 dark:text-slate-300">
              {rating.toFixed(1)} / 5
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
              <div className="text-slate-500 dark:text-slate-400">
                Бюджетных мест
              </div>
              <div className="font-semibold text-slate-900 dark:text-white">
                {institution.places ?? "—"}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
              <div className="text-slate-500 dark:text-slate-400">
                Средний балл ЕГЭ
              </div>
              <div className="font-semibold text-slate-900 dark:text-white">
                {institution.avgEge ?? "—"}
              </div>
            </div>
          </div>

          {institution.subjects.length > 0 && (
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Что сдавать
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {institution.subjects.map((s) => (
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

          <div className="mt-4">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Программы
            </h2>
            <div className="space-y-2">
              {institution.programs.length === 0 ? (
                <p className="text-sm text-slate-400">Программы уточняются</p>
              ) : (
                institution.programs.map((p) => (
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
                          {institution.type === "колледж"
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

          <p className="mt-6 text-xs text-slate-400">{institution.source}</p>
        </div>
      </section>
    </main>
  );
}