import { Callout } from "@/components/Callout";
import { Outbound } from "@/components/Outbound";
import { GuidePager, GuideTrail } from "@/components/GuideSequence";
import { PageHeader } from "@/components/PageHeader";
import { official } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Étudier au Canada : étapes, budget et documents",
  description:
    "Préparer un projet d’études au Canada : choisir une école désignée, estimer le budget, réunir les documents et prévoir l’après-diplôme.",
  path: "/etudier",
  image: "/images/people-6027028_1280.jpg",
  imageAlt: "Étudiants réunis sur un campus",
});

export default function EtudierPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/etudier"
        kicker="Avant l’arrivée"
        title="Étudier au Canada"
        lede="Avant de déposer un dossier, il faut un projet clair, une école admissible et un budget qui tient sans miracle."
      />
      <GuideTrail href="/etudier" />
      <div className="prose-guide">
        <h2 id="projet">Définir son projet d’études</h2>
        <p>
          Le programme doit coller à tes compétences et à ce que tu veux faire après le
          diplôme. Trois questions suffisent pour commencer : quel domaine te correspond,
          quel métier tu vises, et si tu as les prérequis scolaires et linguistiques.
        </p>
        <ul>
          <li>
            <strong>Cégep</strong> — parcours technique ou préuniversitaire, propre au Québec.
          </li>
          <li>
            <strong>Université</strong> — baccalauréat, maîtrise, doctorat.
          </li>
          <li>
            <strong>Collège</strong> — formations souvent plus courtes et tournées vers un métier. Les collèges privés coûtent en général plus cher.
          </li>
        </ul>

        <h2 id="institution">Choisir la bonne institution</h2>
        <p>
          Seule une école de la{" "}
          <Outbound href={official.dli}>liste des établissements d’enseignement désignés</Outbound>{" "}
          peut appuyer un permis d’études. Une belle brochure ne remplace pas cette liste.
        </p>
        <ul>
          <li>
            <strong>Frais de scolarité.</strong> Pour un étudiant international, compte souvent
            entre 15&nbsp;000 et 40&nbsp;000&nbsp;CAD par année, parfois bien plus selon le
            programme. Le simulateur du site de l’école fait foi.
          </li>
          <li>
            <strong>Réputation et stages.</strong> Regarde les classements, les avis d’étudiants et si le programme inclut un stage ou une alternance.
          </li>
          <li>
            <strong>Services aux étudiants internationaux.</strong> Accueil, aide au permis, logement, orientation.
          </li>
          <li>
            <strong>Bourses.</strong> Certaines écoles en offrent selon le dossier. Il faut les demander, elles n’arrivent pas toutes seules.
          </li>
        </ul>

        <h2 id="budget">Planifier le budget</h2>
        <p>
          Les études au Canada sont un vrai investissement. IRCC exige une{" "}
          <Outbound href={official.funds}>preuve de fonds</Outbound> qui couvre la scolarité,
          le transport et la subsistance, sans compter sur un emploi au Canada. Hors Québec,
          pour une demande déposée le 1er septembre 2026 ou après, la subsistance d’une
          personne est fixée à 23&nbsp;448&nbsp;$ pour la première année, scolarité et
          transport en plus. Le détail est dans le{" "}
          <a href="/admission#documents">parcours d’admission</a>.
        </p>
        <ul>
          <li>Droits de scolarité, selon l’école et la province.</li>
          <li>Logement, nourriture, transport, assurance maladie.</li>
          <li>Matériel, selon le domaine, et un peu de marge pour le quotidien.</li>
        </ul>
        <Callout title="Le travail étudiant ne finance pas tout le programme">
          <p>
            Avec la condition écrite sur le permis, IRCC autorise jusqu’à 24&nbsp;heures
            par semaine hors campus pendant les sessions, et un horaire sans plafond pendant
            les congés prévus au calendrier. Le détail est sur la page{" "}
            <Outbound href={official.workOffCampus}>travailler hors campus</Outbound>.
            Ce revenu aide pour les courses et le transport. Il ne remplace pas la preuve
            de fonds.
          </p>
        </Callout>
        <p>D’autres pistes, à vérifier une par une :</p>
        <ul>
          <li>Bourses de l’école ou d’un gouvernement.</li>
          <li>Prêts proposés par certaines banques aux étudiants internationaux.</li>
        </ul>

        <h2 id="documents">Préparer les documents</h2>
        <ul>
          <li>Relevés de notes et diplômes, traduits en français ou en anglais si besoin.</li>
          <li>
            Preuve de langue demandée par le programme : IELTS ou TOEFL pour l’anglais, TEF ou TCF pour le français. Chaque école fixe ses seuils.
          </li>
          <li>Lettre de motivation et CV, surtout en maîtrise et au doctorat.</li>
          <li>Lettres de recommandation, selon le cycle.</li>
        </ul>
        <p>Les dates limites changent d’un programme à l’autre. Note-les avant de rassembler le dossier.</p>

        <h2 id="apres">Après le diplôme</h2>
        <p>
          Le <Outbound href={official.pgwp}>permis de travail postdiplôme</Outbound> permet,
          sous conditions, de travailler au Canada une fois les études terminées. La durée,
          le niveau de langue et, pour plusieurs programmes, le domaine d’études se
          vérifient avant de choisir l’école. Ensuite, la résidence permanente se demande
          à part, par Entrée express, une province, ou le Québec.
        </p>
        <p>
          L’ordre complet, de la lettre d’acceptation jusqu’à ces voies, est dans la page{" "}
          <a href="/admission">processus d’admission</a>.
        </p>
      </div>
      <GuidePager href="/etudier" />
    </article>
  );
}
