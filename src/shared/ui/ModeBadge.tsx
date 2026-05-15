import type { ScheduleDataSource } from "@/shared/api/scheduleApi";

type ModeBadgeProps = {
  source: ScheduleDataSource;
};

export function ModeBadge({ source }: ModeBadgeProps) {
  const isApiMode = source === "api";

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 font-[var(--font-text)] text-xs font-extrabold ${
        isApiMode
          ? "border-teal-200 bg-teal-50 text-teal-800"
          : "border-amber-200 bg-amber-50 text-amber-800"
      }`}
    >
      {isApiMode ? "API-режим" : "Демо-режим"}
    </span>
  );
}
