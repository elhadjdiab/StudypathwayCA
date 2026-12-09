export type ReadingStep = {
  href: string;
  label: string;
  title: string;
  text: string;
};

export const readingPath: ReadingStep[] = [
  {
    href: "/etudier",
    label: "Étudier",
    title: "Préparer le projet",
    text: "École désignée, budget et documents, avant de déposer quoi que ce soit.",
  },
  {
    href: "/admission",
    label: "Admission",
    title: "Déposer le dossier",
    text: "Lettre d’acceptation, permis d’études, puis les voies vers la résidence permanente.",
  },
  {
    href: "/logement",
    label: "Logement",
    title: "Trouver un logement",
    text: "Lire une annonce, comparer les loyers et voir où c’est plus abordable.",
  },
  {
    href: "/cout-de-la-vie",
    label: "Coût de la vie",
    title: "Estimer le quotidien",
    text: "Transport, courses, saisons : ce qui fait bouger le mois.",
  },
  {
    href: "/villes",
    label: "Villes",
    title: "Comparer les villes",
    text: "Toronto, Montréal, Vancouver, Calgary et Ottawa, avec leurs limites.",
  },
  {
    href: "/culture",
    label: "Culture",
    title: "Arriver sur place",
    text: "Rythme, hiver et repères pour les premières semaines.",
  },
];

export function readingNeighbors(href: string) {
  const index = readingPath.findIndex((step) => step.href === href);
  return {
    index,
    current: index >= 0 ? readingPath[index] : undefined,
    previous: index > 0 ? readingPath[index - 1] : undefined,
    next: index >= 0 && index < readingPath.length - 1 ? readingPath[index + 1] : undefined,
  };
}
