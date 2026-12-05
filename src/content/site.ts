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
    description: "École, lettre d’acceptation, permis d’études, puis résidence permanente.",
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
  funds:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/obtenir-documents/preuve-ressources-financieres.html",
  pal: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/obtenir-documents/lettre-attestation-provinciale.html",
  apply:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/presenter-demande.html",
  work: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail.html",
  workOffCampus:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail/travailler-hors-campus.html",
  pgwp: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail/apres-obtention-diplome/au-sujet.html",
  pgwpEligibility:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/travail/apres-obtention-diplome/admissibilite.html",
  expressEntry:
    "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express.html",
  cec: "https://ircc.canada.ca/francais/centre-aide/reponse.asp?qnum=519",
  pnp: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/candidats-provinces.html",
  caq: "https://www.quebec.ca/education/etudier-quebec/demande-selection-temporaire",
  pstq: "https://www.quebec.ca/immigration/permanente/choisir-quebec",
  peq: "https://www.quebec.ca/immigration/permanente/travailleurs-qualifies/programme-experience-quebecoise/a-propos",
  sram: "https://www.sram.qc.ca",
  ouac: "https://www.ouac.on.ca",
  collegesOntario: "https://www.ontariocolleges.ca",
};
