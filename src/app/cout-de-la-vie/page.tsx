import { GuidePager, GuideTrail } from "@/components/GuideSequence";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coût de la vie pour un étudiant au Canada",
  description:
    "Logement, transport, saisons et courses : ce qui change le budget d’un étudiant à Montréal, Toronto ou Vancouver.",
  path: "/cout-de-la-vie",
  image: "/images/dollarCA.jpg",
  imageAlt: "Billets de dollars canadiens",
});

export default function CoutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/cout-de-la-vie"
        kicker="Au quotidien"
        title="Garder un budget qui tient"
        lede="Le coût de la vie change avec la ville, le quartier, la saison et la façon de sortir. Le loyer n’est qu’une ligne parmi d’autres."
      />
      <GuideTrail href="/cout-de-la-vie" />
      <div className="prose-guide">
        <h2 id="facteurs">Ce qui fait bouger les dépenses</h2>
        <ul>
          <li>
            <strong>Le rythme de vie.</strong> Restaurants, courses plaisir et sorties pèsent vite plus que le transport.
          </li>
          <li>
            <strong>Le logement.</strong> Le détail des types et des villes est dans la page <a href="/logement">logement</a>.
          </li>
          <li>
            <strong>Le quartier.</strong> Le centre et les zones proches du campus coûtent plus cher. Un trajet un peu plus long peut alléger le loyer.
          </li>
          <li>
            <strong>Les saisons.</strong> L’hiver ajoute manteau, bottes et parfois le chauffage. L’été donne envie de festivals et de déplacements.
          </li>
          <li>
            <strong>Le transport.</strong> La carte étudiante de transport en commun est presque toujours plus raisonnable qu’une voiture, entre essence, stationnement et entretien.
          </li>
          <li>
            <strong>Les loisirs.</strong> Concerts, sport et musées ont un prix. Beaucoup de villes ont aussi des journées gratuites.
          </li>
        </ul>

        <h2 id="conseils">Tenir le budget</h2>
        <ul>
          <li>Noter les dépenses, même dans une application simple, pour voir la catégorie qui dérape.</li>
          <li>Demander le tarif étudiant : transport, musées, sport, parfois des logiciels.</li>
          <li>Cuisiner. Manger dehors tous les jours efface l’écart entre deux villes.</li>
          <li>Partager loyer, internet et grosses courses en colocation.</li>
          <li>Vérifier les tarifs étudiants avant d’acheter un billet ou du matériel.</li>
        </ul>

        <h2 id="gratuit">Sans trop dépenser</h2>
        <ul>
          <li>Parcs et sentiers, souvent gratuits.</li>
          <li>Festivals, concerts en plein air, expositions temporaires.</li>
          <li>Marche, course, vélo.</li>
          <li>Journées portes ouvertes et visites gratuites de musées.</li>
        </ul>

        <h2 id="villes">Trois villes, trois budgets</h2>
        <ul>
          <li>
            <strong>Montréal.</strong> Plus abordable que Toronto ou Vancouver, avec un bon réseau de transport et beaucoup d’événements d’été.
          </li>
          <li>
            <strong>Toronto.</strong> Ville large et chère, surtout pour se loger. Le transport étudiant et les repas à la maison changent le mois.
          </li>
          <li>
            <strong>Vancouver.</strong> Le cadre est superbe, le logement l’est moins pour un budget étudiant. Regarder hors du centre, près d’un transport vers le campus.
          </li>
        </ul>
      </div>
      <GuidePager href="/cout-de-la-vie" />
    </article>
  );
}
