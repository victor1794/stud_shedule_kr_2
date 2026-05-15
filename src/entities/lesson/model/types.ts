export type DayOfWeek =
  | "Понедельник"
  | "Вторник"
  | "Среда"
  | "Четверг"
  | "Пятница"
  | "Суббота";

export type LessonType = "Лекция" | "Практика" | "Лабораторная" | "Семинар";

export type Lesson = {
  id: string;
  subject: string;
  teacher: string;
  classroom: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  type: LessonType;
  group: string;
  note: string;
};

export type LessonPayload = Omit<Lesson, "id">;

export type LessonFormErrors = Partial<Record<keyof LessonPayload, string>>;
