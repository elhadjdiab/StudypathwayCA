export const site = {
  name: "StudyPathwayCA",
  tagline: "Find your way",
  description:
    "Guides clairs pour préparer, financer et vivre des études au Canada, et éviter les pièges courants.",
  email: "servicesdiab@gmail.com",
  x: "https://x.com/d_abdoulaye2",
};

export type GuideLink = {
  href: string;
  label: string;
  description: string;
};

export const guides: GuideLink[] = [
  {
    href: "/etudier",
    label: "Étudier au Canada",
    description: "Projet, budget, documents et après-diplôme.",
  },
  {
    href: "/admission",
    label: "Admission",
    description: "Québec, Ontario et les autres provinces.",
  },
  {
    href: "/logement",
    label: "Logement",
    description: "Studios, 3½, 4½ et loyers par ville.",
  },
  {
    href: "/cout-de-la-vie",
    label: "Coût de la vie",
    description: "Ce qui fait bouger un budget étudiant.",
  },
  {
    href: "/villes",
    label: "Villes",
    description: "Où poser tes valises.",
  },
  {
    href: "/culture",
    label: "Culture",
    description: "S’intégrer au quotidien.",
  },
];

export const official = {
  dli: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/preparer/liste-etablissements-enseignement-designes.html",
  studyPermit:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes.html",
  documents:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/obtenir-documents.html",
  work: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail.html",
  pgwp: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail/apres-diplome.html",
  sram: "https://www.sram.qc.ca",
  ouac: "https://www.ouac.on.ca",
  collegesOntario: "https://www.ontariocolleges.ca",
};
