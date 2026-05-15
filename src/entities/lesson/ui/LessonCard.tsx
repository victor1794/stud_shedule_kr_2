import Link from "next/link";
import type { Lesson } from "@/entities/lesson/model/types";
import { LESSON_TYPE_STYLES } from "@/shared/constants/lessonTypes";
import { Button } from "@/shared/ui/Button";

type LessonCardProps = {
  lesson: Lesson;
};

export function LessonCard({ lesson }: LessonCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white/92 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${LESSON_TYPE_STYLES[lesson.type]}`}>
              {lesson.type}
            </span>
            <span className="font-[var(--font-text)] text-sm font-bold text-slate-500">
              {lesson.startTime} - {lesson.endTime}
            </span>
          </div>
          <Link href={`/schedule/${lesson.id}`} className="text-xl font-extrabold text-slate-950 hover:text-teal-800">
            {lesson.subject}
          </Link>
          <p className="mt-2 font-[var(--font-text)] text-sm font-semibold text-slate-600">
            {lesson.teacher}
          </p>
        </div>
        <div className="font-[var(--font-text)] text-sm font-bold text-slate-700 sm:text-right">
          <p>{lesson.classroom}</p>
          <p className="text-slate-500">{lesson.group}</p>
        </div>
      </div>
      {lesson.note ? (
        <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 font-[var(--font-text)] text-sm text-slate-600">
          {lesson.note}
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button href={`/schedule/${lesson.id}`} variant="secondary" className="min-h-10 px-4">
          Подробнее
        </Button>
        <Button href={`/schedule/${lesson.id}/edit`} variant="ghost" className="min-h-10 px-4">
          Изменить
        </Button>
      </div>
    </article>
  );
}
