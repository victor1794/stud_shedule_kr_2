import type { LessonType } from "@/entities/lesson/model/types";

export const LESSON_TYPES: LessonType[] = [
  "Лекция",
  "Практика",
  "Лабораторная",
  "Семинар",
];

export const LESSON_TYPE_STYLES: Record<LessonType, string> = {
  Лекция: "bg-teal-100 text-teal-800 border-teal-200",
  Практика: "bg-amber-100 text-amber-900 border-amber-200",
  Лабораторная: "bg-sky-100 text-sky-800 border-sky-200",
  Семинар: "bg-rose-100 text-rose-800 border-rose-200",
};
