import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

type Page = "portfolio" | "prizes" | "about";

const linkClass = "transition-colors hover:text-foreground";
const activeClass = "text-foreground";

/**
 * Shared header: brand left, page links centered, actions right.
 * The centered column keeps the links in the same place on every page,
 * and public/mandara-villa.html mirrors these measurements.
 */
export function SiteHeader({ current, actions }: { current: Page; actions?: ReactNode }) {
  const onHome = current === "portfolio";
  const cls = (page: Page) => (current === page ? activeClass : linkClass);
  const aria = (page: Page) => (current === page ? ("page" as const) : undefined);

  return (
    <header className="relative z-20 mx-auto max-w-[1200px] px-4 pt-4 sm:px-6 sm:pt-7">
      <div className="glass grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-2xl px-4 py-3 sm:h-16 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:py-0 sm:px-6">
        {onHome ? (
          <a href="#top" className="flex min-w-0 items-baseline gap-2" aria-label="Ghazaly home">
            <Brand />
          </a>
        ) : (
          <Link to="/" className="flex min-w-0 items-baseline gap-2" aria-label="Ghazaly home">
            <Brand />
          </Link>
        )}
        <nav
          aria-label="Primary navigation"
          className="col-span-2 row-start-2 flex items-center justify-center gap-6 text-[13px] font-medium text-muted-foreground sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-8"
        >
          {onHome ? (
            <a href="#work" aria-current="page" className={activeClass}>Portfolio</a>
          ) : (
            <Link to="/" className={linkClass}>Portfolio</Link>
          )}
          <Link to="/prizes" aria-current={aria("prizes")} className={cls("prizes")}>Prizes</Link>
          <Link to="/about" aria-current={aria("about")} className={cls("about")}>About Me</Link>
          <a href="/mandara-villa.html#3d-entrance" className={linkClass}>AI</a>
        </nav>
        <div className="flex min-h-11 shrink-0 items-center justify-end gap-2.5 sm:col-start-3 sm:row-start-1">
          <ThemeToggle />
          {actions}
        </div>
      </div>
    </header>
  );
}

function Brand() {
  return (
    <>
      <span className="font-serif text-xl font-medium">Ghazaly</span>
      <span className="hidden text-[11px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">Architecture</span>
    </>
  );
}
