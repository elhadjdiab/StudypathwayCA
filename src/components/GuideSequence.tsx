import Link from "next/link";
import { readingNeighbors, readingPath } from "@/content/pathway";

export function GuideTrail({ href }: { href: string }) {
  const { index } = readingNeighbors(href);

  return (
    <nav aria-label="Parcours des guides" className="mt-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-maple uppercase">
        Parcours · {index + 1} / {readingPath.length}
      </p>
      <ol className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {readingPath.map((step, stepIndex) => {
          const current = step.href === href;
          return (
            <li key={step.href} className="shrink-0">
              <Link
                href={step.href}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "inline-flex items-center gap-2 bg-maple px-3 py-2 text-sm font-semibold text-white"
                    : "inline-flex items-center gap-2 border border-line bg-paper-2 px-3 py-2 text-sm text-ink hover:border-maple hover:text-maple"
                }
              >
                <span className={current ? "font-display text-white/80" : "font-display text-maple"}>
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                {step.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function GuidePager({ href }: { href: string }) {
  const { previous, next } = readingNeighbors(href);

  if (!previous && !next) return null;

  return (
    <nav aria-label="Suite de la lecture" className="mt-14 grid gap-3 sm:grid-cols-2">
      {previous ? (
        <Link href={previous.href} className="border border-line bg-paper-2 px-5 py-4 hover:border-maple">
          <span className="text-xs font-semibold tracking-[0.16em] text-maple uppercase">Retour</span>
          <span className="mt-2 block font-display text-2xl text-ink">{previous.title}</span>
          <span className="mt-1 block text-ink-soft">{previous.text}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          href={next.href}
          className={`path-next border border-maple px-5 py-4${previous ? " sm:col-start-2" : ""}`}
        >
          <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80">Continuer</span>
          <span className="mt-2 block font-display text-2xl">{next.title}</span>
          <span className="mt-1 block opacity-90">{next.text}</span>
        </Link>
      ) : null}
    </nav>
  );
}
