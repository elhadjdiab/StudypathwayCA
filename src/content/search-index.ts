export type SearchDoc = {
  title: string;
  href: string;
  section: string;
  text: string;
};

export const searchIndex: SearchDoc[] = [
  {
    title: "Définir son projet d’études",
    href: "/etudier#projet",
    section: "Étudier au Canada",
    text: "Cégep, université ou collège privé. Objectif professionnel, prérequis académiques et linguistiques.",
  },
  {
    title: "Choisir un établissement désigné",
    href: "/etudier#institution",
    section: "Étudier au Canada",
    text: "Frais de scolarité, réputation, stages, services aux étudiants internationaux, bourses. Liste des DLI.",
  },
  {
    title: "Planifier le budget",
    href: "/etudier#budget",
    section: "Étudier au Canada",
    text: "Droits de scolarité, preuve de fonds IRCC, logement, travail hors campus, bourses et prêts. Ne pas compter sur le travail pour tout payer.",
  },
  {
    title: "Préparer les documents",
    href: "/etudier#documents",
    section: "Étudier au Canada",
    text: "Relevés de notes, diplômes traduits, IELTS, TOEFL, TEF, lettre de motivation, CV, recommandations, délais.",
  },
  {
    title: "Après le diplôme",
    href: "/etudier#apres",
    section: "Étudier au Canada",
    text: "Permis de travail postdiplôme PGWP, résidence permanente, marché de l’emploi.",
  },
  {
    title: "Permis d’études et CAQ",
    href: "/admission#permis",
    section: "Admission",
    text: "Établissement désigné, lettre d’acceptation, preuve de fonds, attestation provinciale, CAQ pour le Québec.",
  },
  {
    title: "Admission au Québec",
    href: "/admission#quebec",
    section: "Admission",
    text: "Cégeps, SRAM, collèges privés, universités : Montréal, Laval, Sherbrooke, McGill, UQAM.",
  },
  {
    title: "Admission en Ontario",
    href: "/admission#ontario",
    section: "Admission",
    text: "Universités via OUAC. Collèges via Ontario Colleges. Toronto, York, Ottawa, Western, McMaster, George Brown, Humber, Seneca.",
  },
  {
    title: "Autres provinces",
    href: "/admission#autres",
    section: "Admission",
    text: "Colombie-Britannique, Alberta, Saskatchewan, Manitoba, Nouvelle-Écosse, Nouveau-Brunswick. UBC, Calgary, Dalhousie.",
  },
  {
    title: "Types de logements",
    href: "/logement#types",
    section: "Logement",
    text: "Studio, 3½, 4½, 5½. Nombre de pièces au Québec. Colocation.",
  },
  {
    title: "Loyers par ville",
    href: "/logement#loyers",
    section: "Logement",
    text: "Montréal, Québec, Toronto, Ottawa, Halifax, Calgary, Vancouver, Winnipeg. Fourchettes indicatives.",
  },
  {
    title: "Villes plus abordables",
    href: "/logement#alternatives",
    section: "Logement",
    text: "Trois-Rivières, Sherbrooke, Winnipeg, Chicoutimi. Partager un logement.",
  },
  {
    title: "Ce qui change le coût de la vie",
    href: "/cout-de-la-vie#facteurs",
    section: "Coût de la vie",
    text: "Logement, quartier, saisons, transport, restaurants, loisirs, chauffage, hiver.",
  },
  {
    title: "Gérer son budget",
    href: "/cout-de-la-vie#conseils",
    section: "Coût de la vie",
    text: "Suivre les dépenses, rabais étudiants, cuisiner, colocation, promotions.",
  },
  {
    title: "Activités gratuites",
    href: "/cout-de-la-vie#gratuit",
    section: "Coût de la vie",
    text: "Parcs, festivals, randonnée, musées, journées portes ouvertes. Montréal, Toronto, Vancouver.",
  },
  {
    title: "Toronto",
    href: "/villes#toronto",
    section: "Villes",
    text: "Emplois, diversité, vie nocturne. Loyer élevé et circulation.",
  },
  {
    title: "Montréal",
    href: "/villes#montreal",
    section: "Villes",
    text: "Culture francophone, festivals, loyer plus abordable, hivers rigoureux.",
  },
  {
    title: "Vancouver",
    href: "/villes#vancouver",
    section: "Villes",
    text: "Mer et montagnes, climat doux, logement très cher.",
  },
  {
    title: "Calgary",
    href: "/villes#calgary",
    section: "Villes",
    text: "Salaires, énergie, hivers froids.",
  },
  {
    title: "Ottawa",
    href: "/villes#ottawa",
    section: "Villes",
    text: "Capitale, sécurité, institutions, rythme plus calme.",
  },
  {
    title: "Culture canadienne",
    href: "/culture#diversite",
    section: "Culture",
    text: "Diversité, politesse, hiver, équilibre travail et études, Fête du Canada, Action de grâce, Noël, Halloween.",
  },
  {
    title: "Écrire à StudyPathwayCA",
    href: "/contact",
    section: "Contact",
    text: "Formulaire de contact. Le message s’ouvre dans ton application de courriel.",
  },
];

export function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function searchDocuments(query: string) {
  const needle = normalizeSearch(query.trim());
  if (!needle) return [];
  const terms = needle.split(/\s+/).filter(Boolean);
  return searchIndex.filter((doc) => {
    const haystack = normalizeSearch(`${doc.title} ${doc.section} ${doc.text}`);
    return terms.every((term) => haystack.includes(term));
  });
}
