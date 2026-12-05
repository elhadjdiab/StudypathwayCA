import { Callout } from "@/components/Callout";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Logement étudiant au Canada : loyers par ville",
  description:
    "Studio, 3½, 4½ et 5½ : comprendre les annonces et comparer des loyers indicatifs à Montréal, Toronto, Vancouver et ailleurs.",
  path: "/logement",
  image: "/images/campus-347285_1280.jpg",
  imageAlt: "Bâtiments d’un campus",
});

const rents = [
  ["Québec", "Montréal", "700 – 1 100", "900 – 1 400", "1 200 – 1 700", "1 500 – 2 000"],
  ["Québec", "Québec", "600 – 900", "800 – 1 200", "1 000 – 1 500", "1 200 – 1 800"],
  ["Ontario", "Toronto", "1 200 – 1 800", "1 500 – 2 200", "2 000 – 2 800", "2 500 – 3 200"],
  ["Ontario", "Ottawa", "1 100 – 1 600", "1 300 – 1 900", "1 800 – 2 400", "2 000 – 2 700"],
  ["Nouvelle-Écosse", "Halifax", "900 – 1 300", "1 100 – 1 500", "1 400 – 1 900", "1 800 – 2 300"],
  ["Alberta", "Calgary", "1 000 – 1 500", "1 200 – 1 800", "1 500 – 2 200", "1 800 – 2 500"],
  ["Colombie-Britannique", "Vancouver", "1 400 – 2 000", "1 600 – 2 500", "2 500 – 3 500", "3 000 – 4 000"],
  ["Manitoba", "Winnipeg", "800 – 1 200", "1 000 – 1 400", "1 300 – 1 800", "1 600 – 2 100"],
];

export default function LogementPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/logement"
        kicker="Se loger"
        title="Comprendre le logement au Canada"
        lede="Le vocabulaire des annonces n’est pas le même partout. Au Québec, le chiffre d’un 3½ parle du nombre de pièces, pas du nombre de chambres."
      />
      <div className="prose-guide">
        <h2 id="types">Types courants</h2>
        <ul>
          <li>
            <strong>Studio.</strong> Une pièce pour dormir, vivre et cuisiner, salle de bain séparée.
          </li>
          <li>
            <strong>3½.</strong> Une chambre, un salon, une cuisine, une salle de bain.
          </li>
          <li>
            <strong>4½.</strong> Deux chambres, un salon, une cuisine, une salle de bain.
          </li>
          <li>
            <strong>5½.</strong> Trois chambres, un salon, une cuisine, une salle de bain.
          </li>
        </ul>
        <p>Les 3½ et 4½ reviennent le plus souvent chez les étudiants et les jeunes travailleurs.</p>

        <h2 id="loyers">Prix des loyers par ville</h2>
        <Callout title="Fourchettes indicatives, pas un bail">
          <p>
            Ces montants sont des ordres de grandeur en dollars canadiens par mois. Le marché
            bouge, et une colocation — chambre seule ou partagée, pièces communes en partage —
            descend souvent en dessous.
          </p>
        </Callout>
        <div className="overflow-x-auto border border-line">
          <table className="rent-table">
            <thead>
              <tr>
                <th>Province</th>
                <th>Ville</th>
                <th>Studio</th>
                <th>3½</th>
                <th>4½</th>
                <th>5½</th>
              </tr>
            </thead>
            <tbody>
              {rents.map((row) => (
                <tr key={row[1]}>
                  {row.map((cell, index) => (
                    <td key={`${row[1]}-${index}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="alternatives">Villes plus abordables</h2>
        <ul>
          <li>
            <strong>Trois-Rivières</strong> — ville étudiante, loyers plus bas.
          </li>
          <li>
            <strong>Sherbrooke</strong> — très présente dans les parcours étudiants.
          </li>
          <li>
            <strong>Winnipeg</strong> — coût de la vie plus doux que Toronto ou Vancouver.
          </li>
          <li>
            <strong>Saguenay (Chicoutimi)</strong> — abordable, avec des hivers sérieux.
          </li>
        </ul>
        <p>
          Partager un logement reste le levier le plus simple : le loyer, l’internet et
          parfois les courses se divisent. Le détail du budget quotidien est sur la page{" "}
          <a href="/cout-de-la-vie">coût de la vie</a>.
        </p>
      </div>
    </article>
  );
}
