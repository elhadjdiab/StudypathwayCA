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
    text: "Droits de scolarité, preuve de fonds IRCC, 23448 dollars de subsistance hors Québec, logement, travail hors campus, bourses et prêts.",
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
    title: "Ordre du parcours d’admission",
    href: "/admission#eed",
    section: "Admission",
    text: "Établissement désigné, lettre d’acceptation, lettre d’attestation provinciale ou CAQ, preuve de fonds, permis d’études IRCC.",
  },
  {
    title: "Lettre d’attestation et CAQ",
    href: "/admission#attestation",
    section: "Admission",
    text: "LAP ou LAT dans la plupart des provinces. Certificat d’acceptation du Québec avant le permis d’études. Exemption de LAP pour une maîtrise ou un doctorat dans un établissement public.",
  },
  {
    title: "Preuve de fonds du permis d’études",
    href: "/admission#documents",
    section: "Admission",
    text: "Scolarité, transport et subsistance. 23448 dollars par année pour une personne hors Québec si la demande est déposée le 1er septembre 2026 ou après. Le Québec a son propre barème.",
  },
  {
    title: "Demander le permis d’études",
    href: "/admission#permis",
    section: "Admission",
    text: "Demande en ligne à IRCC, frais de 150 dollars, lettre d’acceptation vérifiée par l’école, délai selon le pays.",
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
    title: "Permis de travail postdiplôme",
    href: "/admission#ptpd",
    section: "Admission",
    text: "PTPD après le diplôme. Durée selon le programme, NCLC 7 ou 5, domaine d’études pour plusieurs programmes non menant à un grade.",
  },
  {
    title: "Résidence permanente après les études",
    href: "/admission#residence",
    section: "Admission",
    text: "Entrée express, catégorie de l’expérience canadienne, Programme des candidats des provinces. Au Québec, Arrima et Programme de sélection des travailleurs qualifiés. Le PEQ est fermé depuis le 31 octobre 2026.",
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
