import Link from "next/link";
import { MediaCard } from "@/components/MediaCard";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guides pour étudier au Canada",
  description:
    "Articles courts pour préparer l’arrivée : démarches, villes, culture et logement étudiant au Canada.",
  path: "/blog",
  image: "/images/istockphoto-2105091005-1024x1024.jpg",
  imageAlt: "Étudiant avec des livres",
});

const posts = [
  {
    href: "/etudier",
    title: "Étudier au Canada, dans l’ordre",
    text: "Projet, école désignée, budget et documents, avant le permis.",
    image: "/images/istockphoto-2105091005-1024x1024.jpg",
    alt: "Étudiant avec des livres",
  },
  {
    href: "/villes",
    title: "Cinq villes pour poser les valises",
    text: "Toronto, Montréal, Vancouver, Calgary et Ottawa, avec ce que chacune coûte vraiment.",
    image: "/images/TorontoWriting.jpg",
    alt: "Rue de Toronto",
  },
  {
    href: "/culture",
    title: "À quoi s’attendre en arrivant",
    text: "Politesse, hiver, fêtes et rythme entre les cours et le travail.",
    image: "/images/Neige.jpg",
    alt: "Paysage d’hiver",
  },
  {
    href: "/logement",
    title: "Lire une annonce de logement",
    text: "Studio, 3½, 4½ : le vocabulaire qui évite de visiter le mauvais appartement.",
    image: "/images/young-1822682_1280.jpg",
    alt: "Jeune adulte en ville",
  },
];

export default function BlogPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 pb-16">
      <PageHeader
        path="/blog"
        kicker="Carnet"
        title="Guides pour les nouveaux arrivants"
        lede="Des portes d’entrée vers les pages du site. Pas de compte, pas d’infolettre stockée : si une question est précise, le formulaire de contact ouvre un courriel."
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {posts.map((post) => (
          <MediaCard key={post.href} {...post} />
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-3xl text-ink-soft">
        Une question sur ton dossier ?{" "}
        <Link href="/contact" className="font-semibold text-maple">
          Écris-nous
        </Link>
        . Le message part depuis ton application de courriel.
      </p>
    </article>
  );
}
