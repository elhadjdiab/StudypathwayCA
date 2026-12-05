import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette adresse ne correspond à aucun guide StudyPathwayCA.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-xs font-semibold tracking-[0.18em] text-maple uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl text-ink">Cette page n’existe pas.</h1>
      <p className="mt-4 text-lg text-ink-soft">
        Le guide que tu cherches a peut-être changé d’adresse.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Retour à l’accueil
      </Link>
    </article>
  );
}
