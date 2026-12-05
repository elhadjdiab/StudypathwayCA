import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function PageHeader({
  kicker,
  title,
  lede,
  path,
}: {
  kicker: string;
  title: string;
  lede: string;
  path: string;
}) {
  return (
    <header className="mx-auto max-w-3xl px-5 pt-12 pb-2">
      <JsonLd data={breadcrumbJsonLd(path, title)} />
      <nav aria-label="Fil d’Ariane" className="text-sm text-ink-soft">
        <Link href="/" className="hover:text-maple">
          Accueil
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{title}</span>
      </nav>
      <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-maple uppercase">
        {kicker}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lede}</p>
    </header>
  );
}
