"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { searchDocuments, searchIndex, type SearchDoc } from "@/content/search-index";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");
  const results = searchDocuments(query);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onOpenChange(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onOpenChange]);

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === dialogRef.current) onOpenChange(false);
      }}
    >
      <div className="p-4 sm:p-5">
        <h2 id={titleId} className="font-display text-2xl text-ink">
          Rechercher un guide
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          La recherche parcourt les pages du site, dans ton navigateur.
        </p>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Permis, loyer, Montréal, cégep…"
          className="mt-4 w-full border border-line bg-paper px-3 py-3 text-ink outline-none"
          aria-label="Mot-clé"
        />
        <ul className="mt-4 max-h-80 space-y-2 overflow-auto">
          {query.trim() && results.length === 0 ? (
            <li className="px-1 py-6 text-ink-soft">Aucun passage ne contient ces mots.</li>
          ) : (
            (query.trim() ? results : searchIndex.slice(0, 6)).map((doc) => (
              <Result key={doc.href} doc={doc} onNavigate={() => onOpenChange(false)} />
            ))
          )}
        </ul>
      </div>
    </dialog>
  );
}

function Result({ doc, onNavigate }: { doc: SearchDoc; onNavigate: () => void }) {
  return (
    <li>
      <Link
        href={doc.href}
        onNavigate={onNavigate}
        className="block border border-line px-3 py-3 hover:border-maple"
      >
        <span className="text-xs font-semibold tracking-wide text-gold uppercase">
          {doc.section}
        </span>
        <span className="mt-1 block font-semibold text-ink">{doc.title}</span>
        <span className="mt-1 block text-sm text-ink-soft">{doc.text}</span>
      </Link>
    </li>
  );
}
