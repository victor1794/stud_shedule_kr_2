"use client";

import type { Lesson, LessonPayload } from "@/entities/lesson/model/types";
import {
  createMockLesson,
  deleteMockLesson,
  getMockLessonById,
  getMockSchedule,
  updateMockLesson,
} from "@/shared/mock/mockScheduleStorage";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ScheduleDataSource = "api" | "mock";

export type ScheduleResponse = {
  lessons: Lesson[];
  source: ScheduleDataSource;
};

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: LessonPayload;
};

const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};

const withMockFallback = async <T>(
  apiAction: () => Promise<T>,
  mockAction: () => Promise<T>,
): Promise<T> => {
  try {
    return await apiAction();
  } catch {
    return mockAction();
  }
};

export const getSchedule = async (): Promise<ScheduleResponse> => {
  try {
    return {
      lessons: await request<Lesson[]>("/api/schedule"),
      source: "api",
    };
  } catch {
    return {
      lessons: await getMockSchedule(),
      source: "mock",
    };
  }
};

export const getLessonById = async (id: string): Promise<Lesson | null> =>
  withMockFallback(
    () => request<Lesson>(`/api/schedule/${id}`),
    () => getMockLessonById(id),
  );

export const createLesson = async (data: LessonPayload): Promise<Lesson> =>
  withMockFallback(
    () => request<Lesson>("/api/schedule", { method: "POST", body: data }),
    () => createMockLesson(data),
  );

export const updateLesson = async (id: string, data: LessonPayload): Promise<Lesson> =>
  withMockFallback(
    () => request<Lesson>(`/api/schedule/${id}`, { method: "PUT", body: data }),
    () => updateMockLesson(id, data),
  );

export const deleteLesson = async (id: string): Promise<void> =>
  withMockFallback(
    () => request<void>(`/api/schedule/${id}`, { method: "DELETE" }),
    () => deleteMockLesson(id),
  );
