import Link from "next/link";
import { guides, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-maple">{site.name}</p>
          <p className="mt-2 text-sm tracking-[0.18em] text-ink-soft uppercase">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-ink-soft">{site.description}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Guides</p>
          <ul className="mt-3 space-y-2">
            {guides.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="text-ink hover:text-maple">
                  {guide.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Contact</p>
          <p className="mt-3">
            <a href={`mailto:${site.email}`} className="text-ink hover:text-maple">
              {site.email}
            </a>
          </p>
          <p className="mt-2">
            <a href={site.x} className="text-ink hover:text-maple" target="_blank" rel="noopener noreferrer">
              X / Twitter
            </a>
          </p>
          <p className="mt-2">
            <Link href="/contact" className="text-ink hover:text-maple">
              Écrire un message
            </Link>
          </p>
        </div>
      </div>
      <p className="border-t border-line px-5 py-4 text-center text-sm text-ink-soft">
        © 2026 {site.name}. Les montants cités sont indicatifs et doivent être vérifiés à la source.
      </p>
    </footer>
  );
}
