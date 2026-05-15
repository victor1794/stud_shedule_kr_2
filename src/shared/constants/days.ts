import type { DayOfWeek } from "@/entities/lesson/model/types";

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];

export const ALL_DAYS_FILTER = "Все дни";

export type DayFilterValue = DayOfWeek | typeof ALL_DAYS_FILTER;
