"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Lesson } from "@/entities/lesson/model/types";
import { deleteLesson, getLessonById } from "@/shared/api/scheduleApi";
import { LESSON_TYPE_STYLES } from "@/shared/constants/lessonTypes";
import { Button } from "@/shared/ui/Button";
import { PageShell } from "@/shared/ui/PageShell";

export default function LessonDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setIsLoading(true);
        setError(null);
        setLesson(await getLessonById(params.id));
      } catch {
        setError("Не удалось загрузить занятие");
      } finally {
        setIsLoading(false);
      }
    };

    void loadLesson();
  }, [params.id]);

  const handleDelete = async () => {
    if (!lesson || !window.confirm(`Удалить занятие "${lesson.subject}"?`)) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteLesson(lesson.id);
      router.push("/schedule?action=deleted");
    } catch {
      setError("Не удалось удалить занятие");
      setIsDeleting(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl">
        {isLoading ? (
          <div className="rounded-lg bg-white/75 p-8 font-[var(--font-text)] font-bold text-slate-600">
            Загрузка занятия...
          </div>
        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-8 font-[var(--font-text)] font-bold text-red-700">
            {error}
          </div>
        ) : !lesson ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white/75 p-8 text-center">
            <h1 className="text-3xl font-extrabold text-slate-950">Занятие не найдено</h1>
            <Button href="/schedule" className="mt-5">
              Вернуться к расписанию
            </Button>
          </div>
        ) : (
          <article className="rounded-lg border border-slate-200 bg-white/95 p-6 shadow-sm md:p-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className={`mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-extrabold ${LESSON_TYPE_STYLES[lesson.type]}`}>
                  {lesson.type}
                </span>
                <h1 className="text-4xl font-extrabold text-slate-950">{lesson.subject}</h1>
                <p className="mt-3 font-[var(--font-text)] text-lg font-bold text-slate-600">
                  {lesson.dayOfWeek}, {lesson.startTime} - {lesson.endTime}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 px-4 py-3 font-[var(--font-text)] text-sm font-extrabold text-slate-700">
                {lesson.group}
              </div>
            </div>

            <dl className="grid gap-4 font-[var(--font-text)] md:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400">Преподаватель</dt>
                <dd className="mt-2 font-bold text-slate-800">{lesson.teacher}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400">Аудитория</dt>
                <dd className="mt-2 font-bold text-slate-800">{lesson.classroom}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-4 md:col-span-2">
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400">Примечание</dt>
                <dd className="mt-2 font-bold text-slate-800">{lesson.note || "Без примечания"}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button href="/schedule" variant="secondary">
                К расписанию
              </Button>
              <Button href={`/schedule/${lesson.id}/edit`} variant="primary">
                Редактировать
              </Button>
              <Button type="button" variant="danger" disabled={isDeleting} onClick={handleDelete}>
                {isDeleting ? "Удаление..." : "Удалить"}
              </Button>
            </div>
          </article>
        )}
      </section>
    </PageShell>
  );
}
