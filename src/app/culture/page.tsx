import { GuidePager, GuideTrail } from "@/components/GuideSequence";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Culture canadienne pour étudiants internationaux",
  description:
    "Politesse, hiver, fêtes et rythme entre études et travail : des repères pour s’intégrer au Canada.",
  path: "/culture",
  image: "/images/Neige.jpg",
  imageAlt: "Paysage d’hiver au Canada",
});

export default function CulturePage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/culture"
        kicker="Vivre ici"
        title="La culture canadienne, au quotidien"
        lede="Le Canada est large et mélangé. Quelques habitudes reviennent pourtant d’une ville à l’autre, et elles rendent les premières semaines plus simples."
      />
      <GuideTrail href="/culture" />
      <div className="prose-guide">
        <h2 id="diversite">Diversité</h2>
        <p>
          À Toronto, Montréal ou Vancouver, plusieurs langues se croisent dans la même
          journée. Le respect et l’inclusion ne sont pas un slogan de brochure : ce sont
          des attentes concrètes en classe et au travail. Les clubs étudiants et les
          événements du quartier restent le chemin le plus court pour rencontrer du monde.
        </p>
        <h2 id="politesse">Politesse</h2>
        <p>
          « Merci », « s’il vous plaît » et « désolé » font partie du rythme normal, même
          pour une petite chose. On attend son tour dans une file. Un bonjour au voisin
          ou dans le couloir suffit souvent. Dans le bus, on cède la place aux personnes
          âgées, aux femmes enceintes et à celles qui portent un enfant.
        </p>
        <h2 id="climat">L’hiver</h2>
        <p>
          Selon la province, le thermomètre passe sous −20&nbsp;°C, parfois sous −30&nbsp;°C.
          Les bâtiments sont chauffés, les gens s’habillent en couches. Un manteau, des
          bottes et des gants prévus pour ce froid valent mieux qu’un achat trop léger
          fait avant de partir. On tape la neige des chaussures en entrant, pour ne pas
          glisser sur l’eau qui fond.
        </p>
        <h2 id="equilibre">Études, travail, repos</h2>
        <p>
          Les horaires se respectent, y compris les pauses. Si tu travailles pendant les
          études, le calendrier doit laisser de la place au sommeil et aux travaux. Le
          plafond d’heures hors campus existe aussi pour ça.
        </p>
        <h2 id="fetes">Quelques fêtes</h2>
        <ul>
          <li>
            <strong>Fête du Canada, le 1<sup>er</sup> juillet.</strong> Feux d’artifice, concerts, rassemblements.
          </li>
          <li>
            <strong>Action de grâce, en octobre.</strong> Un repas pour dire merci, en famille ou entre amis.
          </li>
          <li>
            <strong>Halloween et Noël.</strong> Décorations, déguisements, échanges de cadeaux. Très présents dans les villes.
          </li>
        </ul>
        <p>
          Personne n’attend que tu connaisses tout dès la première semaine. Poser une
          question est bien vu.
        </p>
      </div>
      <GuidePager href="/culture" />
    </article>
  );
}
