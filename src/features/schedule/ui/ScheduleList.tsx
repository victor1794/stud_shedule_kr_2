import type { Lesson } from "@/entities/lesson/model/types";
import { LessonCard } from "@/entities/lesson/ui/LessonCard";
import { DAYS_OF_WEEK } from "@/shared/constants/days";

type ScheduleListProps = {
  lessons: Lesson[];
};

export function ScheduleList({ lessons }: ScheduleListProps) {
  if (lessons.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white/75 p-8 text-center">
        <h2 className="text-2xl font-extrabold text-slate-950">Расписание пустое</h2>
        <p className="mt-3 font-[var(--font-text)] text-slate-600">
          Добавьте первое занятие, чтобы собрать учебную неделю в одном месте.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7">
      {DAYS_OF_WEEK.map((day) => {
        const dayLessons = lessons
          .filter((lesson) => lesson.dayOfWeek === day)
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        if (dayLessons.length === 0) {
          return null;
        }

        return (
          <section key={day} className="grid gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-extrabold text-slate-950">{day}</h2>
              <span className="rounded-full bg-white px-3 py-1 font-[var(--font-text)] text-xs font-extrabold text-slate-500">
                {dayLessons.length}
              </span>
            </div>
            <div className="grid gap-4">
              {dayLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
