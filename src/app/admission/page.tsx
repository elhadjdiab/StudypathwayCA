import Image from "next/image";
import { Callout } from "@/components/Callout";
import { Outbound } from "@/components/Outbound";
import { PageHeader } from "@/components/PageHeader";
import { official } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Admission et permis d’études au Canada",
  description:
    "Admission par province, cégeps, universités, collèges, CAQ au Québec et permis d’études IRCC.",
  path: "/admission",
  image: "/images/college-students-3990783_1280.jpg",
  imageAlt: "Étudiants qui marchent sur un campus",
});

const schools = {
  cegeps: ["Collège Ahuntsic (Montréal)", "Collège Maisonneuve (Montréal)", "Collège Jean-de-Brébeuf (Montréal)", "Collège de Rosemont (Montréal)"],
  prives: ["Collège Stanislas (Montréal)", "Collège international Marie de France (Montréal)", "Collège Saint-Jean-Vianney (Montréal)"],
  quebecUniversities: ["Université de Montréal", "Université Laval (Québec)", "Université de Sherbrooke", "Université McGill (Montréal)", "Université du Québec à Montréal (UQAM)"],
  ontarioUniversities: ["Université de Toronto", "Université York (Toronto)", "Université d’Ottawa", "Université Western (London)", "Université McMaster (Hamilton)"],
  ontarioColleges: ["George Brown College (Toronto)", "Humber College (Toronto)", "Seneca College (Toronto)", "Fanshawe College (London)", "Durham College (Oshawa)"],
};

export default function AdmissionPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/admission"
        kicker="Dossier"
        title="Processus d’admission"
        lede="Chaque province a sa façon de recevoir les dossiers. Le permis d’études, lui, se demande au fédéral, après une vraie lettre d’acceptation."
      />
      <div className="prose-guide">
        <h2 id="permis">Permis d’études</h2>
        <p>
          L’admission dans une école et le permis d’études sont deux démarches. L’école
          décide si elle t’accepte. <Outbound href={official.studyPermit}>IRCC</Outbound>{" "}
          décide si tu peux venir étudier.
        </p>
        <ul>
          <li>Une lettre d’acceptation d’un établissement désigné.</li>
          <li>Une preuve de fonds pour les droits et la vie sur place.</li>
          <li>
            Souvent une attestation de la province. Au Québec, c’est le certificat d’acceptation du Québec (CAQ). Ailleurs, une lettre d’attestation provinciale est exigée dans beaucoup de cas, avec des exemptions.
          </li>
        </ul>
        <Callout title="Les règles du permis bougent">
          <p>
            Plafonds d’admissions, attestations provinciales et montants exigés ont changé
            ces dernières années. La page d’IRCC de l’année de ta demande est la référence,
            pas un vieux tutoriel.
          </p>
        </Callout>

        <h2 id="quebec">Admission au Québec</h2>
        <p>
          Le Québec a un réseau francophone à part, avec les cégeps entre le secondaire et
          l’université. Plusieurs cégeps publics de la région de Montréal passent par le{" "}
          <Outbound href={official.sram}>SRAM</Outbound>. D’autres régions ont leur propre
          service d’admission. Les collèges privés et les universités reçoivent souvent le
          dossier directement.
        </p>
        <h3>Cégeps</h3>
        <ul>
          {schools.cegeps.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Collèges privés</h3>
        <ul>
          {schools.prives.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Universités</h3>
        <ul>
          {schools.quebecUniversities.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <h2 id="ontario">Admission en Ontario</h2>
        <p>
          L’Ontario concentre beaucoup d’universités et de collèges, autour de Toronto et
          au-delà. Deux plateformes distinctes existent. Les mélanger fait perdre des délais.
        </p>
        <Callout title="OUAC pour les universités, Ontario Colleges pour les collèges">
          <p>
            Les universités ontariennes se demandent via le <Outbound href={official.ouac}>OUAC</Outbound>.
            Les collèges passent par <Outbound href={official.collegesOntario}>Ontario Colleges</Outbound>.
            Ce ne sont pas les mêmes dossiers.
          </p>
        </Callout>
        <h3>Universités</h3>
        <ul>
          {schools.ontarioUniversities.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Collèges</h3>
        <p>Les programmes de collège sont en général plus courts et plus proches d’un métier.</p>
        <ul>
          {schools.ontarioColleges.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Étapes, côté collège</h3>
        <ol>
          <li>Créer un compte sur Ontario Colleges.</li>
          <li>Choisir l’établissement et le programme.</li>
          <li>Téléverser les relevés et les autres pièces demandées.</li>
        </ol>

        <h2 id="autres">Les autres provinces</h2>
        <p>
          Ailleurs, la demande se fait le plus souvent sur le site de chaque école. Les frais
          et le coût de la vie varient beaucoup entre l’Ontario, le Québec et l’Ouest.
        </p>
        <h3>Colombie-Britannique</h3>
        <ul>
          <li>Université de la Colombie-Britannique (UBC)</li>
          <li>Université Simon Fraser</li>
          <li>Université de Victoria</li>
        </ul>
        <h3>Alberta</h3>
        <ul>
          <li>Université de Calgary</li>
          <li>Université de l’Alberta (Edmonton)</li>
          <li>Université de Lethbridge</li>
        </ul>
        <h3>Saskatchewan et Manitoba</h3>
        <ul>
          <li>Université de la Saskatchewan</li>
          <li>Université de Regina</li>
          <li>Université du Manitoba</li>
          <li>Université de Winnipeg</li>
        </ul>
        <h3>Provinces de l’Atlantique</h3>
        <ul>
          <li>Université Dalhousie (Halifax)</li>
          <li>Université du Nouveau-Brunswick</li>
        </ul>
        <p>
          Si tes documents ne sont ni en français ni en anglais, prévois une traduction certifiée.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-ink">Quatre campus à ouvrir</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Campus
            href="https://www.ulaval.ca/"
            image="/images/TypingPC.jpg"
            alt="Personne qui travaille sur un ordinateur"
            title="Université Laval"
            text="Québec. « Nous sommes l’Université des idées qui changent le monde. »"
          />
          <Campus
            href="https://www.umontreal.ca/"
            image="/images/Montreal.jpg"
            alt="Vue de Montréal"
            title="Université de Montréal"
            text="Montréal. « Savoir, comprendre, partager. »"
          />
          <Campus
            href="https://www.utoronto.ca/"
            image="/images/UToronto.jpg"
            alt="Campus de l’Université de Toronto"
            title="Université de Toronto"
            text="« Seek knowledge. Achieve excellence. »"
          />
          <Campus
            href="https://www.ubc.ca/"
            image="/images/Vancouver.jpg"
            alt="Bord de mer à Vancouver"
            title="Université de la Colombie-Britannique"
            text="Vancouver. « It starts here. »"
          />
        </div>
      </section>
    </article>
  );
}

function Campus({
  href,
  image,
  alt,
  title,
  text,
}: {
  href: string;
  image: string;
  alt: string;
  title: string;
  text: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group border border-line bg-paper-2">
      <div className="relative aspect-[16/10]">
        <Image src={image} alt={alt} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl text-ink group-hover:text-maple">{title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{text}</p>
      </div>
    </a>
  );
}
