"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const personPattern = /^[\p{L}][\p{L}\s'’-]*$/u;

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nom = String(data.get("nom") ?? "").trim();
    const prenom = String(data.get("prenom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!personPattern.test(nom) || nom.length < 2) {
      setError("Le nom doit contenir au moins deux lettres.");
      setSent(false);
      return;
    }
    if (!personPattern.test(prenom) || prenom.length < 2) {
      setError("Le prénom doit contenir au moins deux lettres.");
      setSent(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Entre une adresse courriel valide.");
      setSent(false);
      return;
    }
    if (message.length < 10) {
      setError("Le message doit faire au moins dix caractères.");
      setSent(false);
      return;
    }

    const body = `Nom : ${nom}\nPrénom : ${prenom}\nCourriel : ${email}\n\n${message}`;
    const url = `mailto:${site.email}?subject=${encodeURIComponent("Message — StudyPathwayCA")}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setError(null);
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
      <p className="text-sm text-ink-soft">
        Rien n’est enregistré sur le site. À l’envoi, ton application de courriel s’ouvre
        avec le message adressé à {site.email}.
      </p>
      <Field id="nom" label="Nom" autoComplete="family-name" />
      <Field id="prenom" label="Prénom" autoComplete="given-name" />
      <Field id="email" label="Courriel" type="email" autoComplete="email" />
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={8}
          className="mt-1 w-full border border-line bg-paper px-3 py-2 text-ink"
          placeholder="Ta question, ta ville visée, ton niveau d’études"
        />
      </div>
      {error ? (
        <p role="alert" className="text-maple">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p role="status" className="text-ink">
          Le courriel est prêt dans ton application. Il reste à l’envoyer.
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary">
        Préparer le courriel
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="mt-1 w-full border border-line bg-paper px-3 py-2 text-ink"
      />
    </div>
  );
}
