"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Lesson, LessonPayload } from "@/entities/lesson/model/types";
import { LessonForm } from "@/entities/lesson/ui/LessonForm";
import { getLessonById, getSchedule, updateLesson } from "@/shared/api/scheduleApi";
import { Button } from "@/shared/ui/Button";
import { PageShell } from "@/shared/ui/PageShell";

export default function EditLessonPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const [currentLesson, schedule] = await Promise.all([
          getLessonById(params.id),
          getSchedule(),
        ]);
        setLesson(currentLesson);
        setLessons(schedule.lessons);
      } catch {
        setError("Не удалось загрузить занятие");
      } finally {
        setIsLoading(false);
      }
    };

    void loadLesson();
  }, [params.id]);

  const handleSubmit = async (payload: LessonPayload) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await updateLesson(params.id, payload);
      router.push("/schedule?action=updated");
    } catch {
      setError("Не удалось сохранить изменения");
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl">
        <div className="mb-6">
          <p className="mb-2 font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">
            Редактирование
          </p>
          <h1 className="text-4xl font-extrabold text-slate-950">Изменение занятия</h1>
        </div>

        {isLoading ? (
          <div className="rounded-lg bg-white/75 p-8 font-[var(--font-text)] font-bold text-slate-600">
            Загрузка формы...
          </div>
        ) : error ? (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-[var(--font-text)] text-sm font-bold text-red-700">
            {error}
          </div>
        ) : !lesson ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white/75 p-8 text-center">
            <h2 className="text-3xl font-extrabold text-slate-950">Занятие не найдено</h2>
            <Button href="/schedule" className="mt-5">
              Вернуться к расписанию
            </Button>
          </div>
        ) : (
          <LessonForm
            initialLesson={lesson}
            lessonsForOverlap={lessons}
            submitLabel="Сохранить изменения"
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
          />
        )}
      </section>
    </PageShell>
  );
}
