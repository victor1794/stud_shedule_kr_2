import Link from "next/link";
import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/70 bg-white/55 px-4 py-3 backdrop-blur">
        <Link href="/" className="text-lg font-extrabold text-slate-950">
          Учебный планер
        </Link>
        <div className="flex items-center gap-2 font-[var(--font-text)] text-sm font-bold text-slate-700">
          <Link className="rounded-lg px-3 py-2 hover:bg-white" href="/">
            Главная
          </Link>
          <Link className="rounded-lg px-3 py-2 hover:bg-white" href="/schedule">
            Расписание
          </Link>
        </div>
      </nav>
      {children}
    </main>
  );
}
