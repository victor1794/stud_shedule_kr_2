import { Button } from "@/shared/ui/Button";
import { PageShell } from "@/shared/ui/PageShell";

const advantages = [
  "единая карточка занятия с преподавателем, аудиторией и примечанием",
  "быстрое добавление, редактирование и удаление пар",
  "готовность к подключению backend API через переменную окружения",
];

export default function HomePage() {
  return (
    <PageShell>
      <section className="grid min-h-[calc(100vh-8rem)] items-center gap-10 pb-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.18em] text-teal-800">
            MVP для курсовой работы
          </p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-slate-950 sm:text-6xl">
            Планирование учебного расписания студента
          </h1>
          <p className="mt-6 max-w-2xl font-[var(--font-text)] text-lg font-semibold leading-8 text-slate-600">
            Клиентская часть веб-приложения на Next.js, React, TypeScript и Tailwind CSS.
            Студент может вести расписание, просматривать детали занятий и работать с данными
            даже без запущенного backend.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/schedule">Открыть расписание</Button>
            <Button href="/schedule/new" variant="secondary">
              Добавить занятие
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-white/80 bg-white/70 p-5 shadow-xl backdrop-blur">
          <div className="absolute right-4 top-4 rounded-full bg-teal-700 px-3 py-1 font-[var(--font-text)] text-xs font-extrabold text-white">
            ИКБО-12-24
          </div>
          <div className="grid gap-4 pt-10">
            {advantages.map((advantage, index) => (
              <div key={advantage} className="rounded-lg bg-white p-4 shadow-sm">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 font-[var(--font-text)] text-sm font-extrabold text-orange-700">
                  {index + 1}
                </span>
                <p className="font-[var(--font-text)] text-base font-bold leading-7 text-slate-700">
                  {advantage}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
