"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { guides, site } from "@/content/site";
import { SearchDialog } from "@/components/SearchDialog";

export function Header() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [guidesPath, setGuidesPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const guidesOpen = guidesPath === pathname;
  const searchOpen = searchPath === pathname;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("spc-theme", next ? "dark" : "light");
  }

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="h-1.5 bg-maple" />
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="min-w-0" aria-label="StudyPathwayCA, accueil">
          <span className="block font-display text-xl leading-none text-maple sm:text-2xl">
            {site.name}
          </span>
          <span className="mt-1 block text-[0.65rem] tracking-[0.22em] text-ink-soft uppercase">
            {site.tagline}
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Principale">
          <NavLink href="/" pathname={pathname}>
            Accueil
          </NavLink>
          <div
            className="relative"
            onMouseEnter={() => setGuidesPath(pathname)}
            onMouseLeave={() => setGuidesPath(null)}
          >
            <button
              type="button"
              className={`px-3 py-2 ${guides.some((guide) => guide.href === pathname) ? "font-semibold text-maple" : "text-ink hover:text-maple"}`}
              aria-expanded={guidesOpen}
              onClick={() => setGuidesPath(guidesOpen ? null : pathname)}
            >
              Guides
            </button>
            {guidesOpen ? (
              <div className="absolute top-full left-0 w-80 border border-line bg-paper-2 p-2 shadow-lg">
                {guides.map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="block px-3 py-2 hover:bg-paper"
                    aria-current={pathname === guide.href ? "page" : undefined}
                    onNavigate={() => setGuidesPath(null)}
                  >
                    <span className={`block font-semibold ${pathname === guide.href ? "text-maple" : "text-ink"}`}>
                      {guide.label}
                    </span>
                    <span className="block text-sm text-ink-soft">{guide.description}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <NavLink href="/contact" pathname={pathname}>
            Contact
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <IconButton label="Rechercher" onClick={() => setSearchPath(pathname)}>
            <SearchIcon />
          </IconButton>
          <IconButton label="Changer le thème" onClick={toggleTheme}>
            <span className="dark:hidden">
              <MoonIcon />
            </span>
            <span className="hidden dark:block">
              <SunIcon />
            </span>
          </IconButton>
          <IconButton
            label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            className="lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>
      </div>

      <SearchDialog
        open={searchOpen}
        onOpenChange={(open) => setSearchPath(open ? pathname : null)}
      />
    </header>
      {menuOpen ? (
        <nav
          className="fixed inset-x-0 bottom-0 top-20 z-30 overflow-auto border-t border-line bg-paper px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <Link
            href="/"
            className={`block py-3 text-lg ${pathname === "/" ? "font-semibold text-maple" : "text-ink"}`}
            aria-current={pathname === "/" ? "page" : undefined}
            onNavigate={() => setMenuPath(null)}
          >
            Accueil
          </Link>
          <p className="pt-3 text-xs font-semibold tracking-[0.16em] text-maple uppercase">Guides</p>
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className={`block py-3 text-lg ${pathname === guide.href ? "font-semibold text-maple" : "text-ink"}`}
              aria-current={pathname === guide.href ? "page" : undefined}
              onNavigate={() => setMenuPath(null)}
            >
              {guide.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`block py-3 text-lg ${pathname === "/contact" ? "font-semibold text-maple" : "text-ink"}`}
            aria-current={pathname === "/contact" ? "page" : undefined}
            onNavigate={() => setMenuPath(null)}
          >
            Contact
          </Link>
        </nav>
      ) : null}
    </>
  );
}

function NavLink({ href, pathname, children }: { href: string; pathname: string; children: string }) {
  const active = pathname === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={active ? "px-3 py-2 font-semibold text-maple" : "px-3 py-2 text-ink hover:text-maple"}
    >
      {children}
    </Link>
  );
}

function IconButton({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center text-ink hover:text-maple ${className}`}
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16.5 20 20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.5 3.5a8.5 8.5 0 1 0 5 12.2A7.2 7.2 0 0 1 15.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
