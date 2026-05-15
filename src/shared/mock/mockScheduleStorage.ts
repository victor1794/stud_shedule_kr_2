"use client";

import type { Lesson, LessonPayload } from "@/entities/lesson/model/types";
import { mockLessons } from "@/shared/mock/lessons";

const STORAGE_KEY = "student_schedule_mock_lessons";
const MOCK_DELAY_MS = 180;

const wait = () =>
  new Promise((resolve) => window.setTimeout(resolve, MOCK_DELAY_MS));

const isBrowser = () => typeof window !== "undefined";

const isLesson = (value: unknown): value is Lesson => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const lesson = value as Record<string, unknown>;

  return (
    typeof lesson.id === "string" &&
    typeof lesson.subject === "string" &&
    typeof lesson.teacher === "string" &&
    typeof lesson.classroom === "string" &&
    typeof lesson.dayOfWeek === "string" &&
    typeof lesson.startTime === "string" &&
    typeof lesson.endTime === "string" &&
    typeof lesson.type === "string" &&
    typeof lesson.group === "string" &&
    typeof lesson.note === "string"
  );
};

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const writeLessons = (lessons: Lesson[]) => {
  if (isBrowser()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
  }
};

const initializeLessons = () => {
  const initialLessons = [...mockLessons];
  writeLessons(initialLessons);
  return initialLessons;
};

const readLessons = (): Lesson[] => {
  if (!isBrowser()) {
    return mockLessons;
  }

  const savedLessons = window.localStorage.getItem(STORAGE_KEY);

  if (!savedLessons) {
    return initializeLessons();
  }

  try {
    const parsedLessons = JSON.parse(savedLessons) as unknown;

    if (!Array.isArray(parsedLessons) || !parsedLessons.every(isLesson)) {
      return initializeLessons();
    }

    return parsedLessons;
  } catch {
    return initializeLessons();
  }
};

export const getMockSchedule = async (): Promise<Lesson[]> => {
  await wait();
  return readLessons();
};

export const getMockLessonById = async (id: string): Promise<Lesson | null> => {
  await wait();
  return readLessons().find((lesson) => lesson.id === id) ?? null;
};

export const createMockLesson = async (data: LessonPayload): Promise<Lesson> => {
  await wait();
  const lessons = readLessons();
  const newLesson: Lesson = {
    id: createId(),
    ...data,
  };

  writeLessons([...lessons, newLesson]);
  return newLesson;
};

export const updateMockLesson = async (
  id: string,
  data: LessonPayload,
): Promise<Lesson> => {
  await wait();
  const lessons = readLessons();
  const existingLesson = lessons.find((lesson) => lesson.id === id);

  if (!existingLesson) {
    throw new Error("Lesson not found");
  }

  const updatedLesson: Lesson = { id, ...data };
  writeLessons(lessons.map((lesson) => (lesson.id === id ? updatedLesson : lesson)));

  return updatedLesson;
};

export const deleteMockLesson = async (id: string): Promise<void> => {
  await wait();
  writeLessons(readLessons().filter((lesson) => lesson.id !== id));
};
