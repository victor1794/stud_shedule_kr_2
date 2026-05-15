import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: string[];
  placeholder?: string;
};

export function Select({
  label,
  error,
  options,
  placeholder,
  id,
  className = "",
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <label className="grid gap-2 text-sm font-bold text-slate-800" htmlFor={selectId}>
      {label}
      <select
        id={selectId}
        className={`min-h-11 rounded-lg border bg-white px-3 py-2 font-[var(--font-text)] text-sm outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100 ${
          error ? "border-red-400" : "border-slate-200"
        } ${className}`}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="font-[var(--font-text)] text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
