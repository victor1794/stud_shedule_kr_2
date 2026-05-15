"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Lesson, LessonFormErrors, LessonPayload } from "@/entities/lesson/model/types";
import { DAYS_OF_WEEK } from "@/shared/constants/days";
import { LESSON_TYPES } from "@/shared/constants/lessonTypes";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Textarea } from "@/shared/ui/Textarea";

type LessonFormProps = {
  initialLesson?: Lesson;
  lessonsForOverlap?: Lesson[];
  submitLabel: string;
  isSubmitting?: boolean;
  onSubmit: (payload: LessonPayload) => Promise<void>;
};

const defaultValues: LessonPayload = {
  subject: "",
  teacher: "",
  classroom: "",
  dayOfWeek: "Понедельник",
  startTime: "",
  endTime: "",
  type: "Лекция",
  group: "ИКБО-12-24",
  note: "",
};

const validateLesson = (values: LessonPayload): LessonFormErrors => {
  const errors: LessonFormErrors = {};
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

  if (!values.subject.trim()) errors.subject = "Введите название дисциплины";
  if (!values.teacher.trim()) errors.teacher = "Введите преподавателя";
  if (!values.classroom.trim()) errors.classroom = "Введите аудиторию";
  if (!values.dayOfWeek) errors.dayOfWeek = "Выберите день недели";
  if (!values.startTime) errors.startTime = "Укажите время начала";
  if (!values.endTime) errors.endTime = "Укажите время окончания";
  if (values.startTime && !timePattern.test(values.startTime)) {
    errors.startTime = "Используйте формат ЧЧ:ММ";
  }
  if (values.endTime && !timePattern.test(values.endTime)) {
    errors.endTime = "Используйте формат ЧЧ:ММ";
  }
  if (!values.type) errors.type = "Выберите тип занятия";
  if (
    timePattern.test(values.startTime) &&
    timePattern.test(values.endTime) &&
    values.endTime <= values.startTime
  ) {
    errors.endTime = "Время окончания должно быть позже начала";
  }

  return errors;
};

const hasTimeOverlap = (
  values: LessonPayload,
  lessons: Lesson[],
  currentLessonId?: string,
) =>
  lessons.some(
    (lesson) =>
      lesson.id !== currentLessonId &&
      lesson.dayOfWeek === values.dayOfWeek &&
      values.startTime < lesson.endTime &&
      values.endTime > lesson.startTime,
  );

export function LessonForm({
  initialLesson,
  lessonsForOverlap = [],
  submitLabel,
  isSubmitting = false,
  onSubmit,
}: LessonFormProps) {
  const initialValues = useMemo<LessonPayload>(
    () => {
      if (!initialLesson) {
        return defaultValues;
      }

      return {
        subject: initialLesson.subject,
        teacher: initialLesson.teacher,
        classroom: initialLesson.classroom,
        dayOfWeek: initialLesson.dayOfWeek,
        startTime: initialLesson.startTime,
        endTime: initialLesson.endTime,
        type: initialLesson.type,
        group: initialLesson.group,
        note: initialLesson.note,
      };
    },
    [initialLesson],
  );
  const [values, setValues] = useState<LessonPayload>(initialValues);
  const [errors, setErrors] = useState<LessonFormErrors>({});
  const [overlapWarning, setOverlapWarning] = useState<string | null>(null);

  const updateField = (field: keyof LessonPayload, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setOverlapWarning(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLesson(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      ...values,
      subject: values.subject.trim(),
      teacher: values.teacher.trim(),
      classroom: values.classroom.trim(),
      group: values.group.trim(),
      note: values.note.trim(),
    };

    if (hasTimeOverlap(payload, lessonsForOverlap, initialLesson?.id)) {
      setOverlapWarning(
        "В выбранный день уже есть занятие, которое пересекается по времени. Измените интервал, чтобы избежать накладки.",
      );
      return;
    }

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-slate-200 bg-white/95 p-5 shadow-sm md:p-7">
      {overlapWarning ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 font-[var(--font-text)] text-sm font-bold leading-6 text-amber-800">
          {overlapWarning}
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Название дисциплины"
          name="subject"
          value={values.subject}
          error={errors.subject}
          placeholder="Например, Фронтенд-разработка"
          onChange={(event) => updateField("subject", event.target.value)}
        />
        <Input
          label="Преподаватель"
          name="teacher"
          value={values.teacher}
          error={errors.teacher}
          placeholder="ФИО преподавателя"
          onChange={(event) => updateField("teacher", event.target.value)}
        />
        <Input
          label="Аудитория"
          name="classroom"
          value={values.classroom}
          error={errors.classroom}
          placeholder="А-305"
          onChange={(event) => updateField("classroom", event.target.value)}
        />
        <Input
          label="Учебная группа"
          name="group"
          value={values.group}
          placeholder="ИКБО-12-24"
          onChange={(event) => updateField("group", event.target.value)}
        />
        <Select
          label="День недели"
          name="dayOfWeek"
          value={values.dayOfWeek}
          error={errors.dayOfWeek}
          options={DAYS_OF_WEEK}
          onChange={(event) => updateField("dayOfWeek", event.target.value)}
        />
        <Select
          label="Тип занятия"
          name="type"
          value={values.type}
          error={errors.type}
          options={LESSON_TYPES}
          onChange={(event) => updateField("type", event.target.value)}
        />
        <Input
          label="Время начала"
          name="startTime"
          inputMode="numeric"
          maxLength={5}
          value={values.startTime}
          error={errors.startTime}
          placeholder="09:00"
          onChange={(event) => updateField("startTime", event.target.value)}
        />
        <Input
          label="Время окончания"
          name="endTime"
          inputMode="numeric"
          maxLength={5}
          value={values.endTime}
          error={errors.endTime}
          placeholder="10:30"
          onChange={(event) => updateField("endTime", event.target.value)}
        />
      </div>
      <Textarea
        label="Примечание"
        name="note"
        value={values.note}
        placeholder="Тема, формат занятия или важная подготовка"
        onChange={(event) => updateField("note", event.target.value)}
      />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button href="/schedule" variant="secondary">
          Отмена
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Сохранение..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
