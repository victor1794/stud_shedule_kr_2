import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, id, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="grid gap-2 text-sm font-bold text-slate-800" htmlFor={inputId}>
      {label}
      <input
        id={inputId}
        className={`min-h-11 rounded-lg border bg-white px-3 py-2 font-[var(--font-text)] text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 ${
          error ? "border-red-400" : "border-slate-200"
        } ${className}`}
        {...props}
      />
      {error ? <span className="font-[var(--font-text)] text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
