"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lesson, LessonPayload } from "@/entities/lesson/model/types";
import { LessonForm } from "@/entities/lesson/ui/LessonForm";
import { createLesson, getSchedule } from "@/shared/api/scheduleApi";
import { PageShell } from "@/shared/ui/PageShell";

export default function NewLessonPage() {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLessons = async () => {
      try {
        const schedule = await getSchedule();
        setLessons(schedule.lessons);
      } catch {
        setError("Не удалось загрузить расписание для проверки пересечений.");
      }
    };

    void loadLessons();
  }, []);

  const handleSubmit = async (payload: LessonPayload) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await createLesson(payload);
      router.push("/schedule?action=created");
    } catch {
      setError("Не удалось добавить занятие. Проверьте данные и попробуйте снова.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl">
        <div className="mb-6">
          <p className="mb-2 font-[var(--font-text)] text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">
            Новое занятие
          </p>
          <h1 className="text-4xl font-extrabold text-slate-950">Добавление пары</h1>
        </div>
        {error ? (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-[var(--font-text)] text-sm font-bold text-red-700">
            {error}
          </div>
        ) : null}
        <LessonForm
          lessonsForOverlap={lessons}
          submitLabel="Добавить занятие"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      </section>
    </PageShell>
  );
}
