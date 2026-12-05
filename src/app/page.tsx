import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { MediaCard } from "@/components/MediaCard";
import { guides } from "@/content/site";
import { pageMetadata, websiteJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "StudyPathwayCA — Guides pour étudier au Canada",
  description:
    "Guides pour étudiants internationaux : admission, permis d’études, logement, coût de la vie et villes au Canada.",
  path: "/",
  absolute: true,
  image: "/images/Neige.jpg",
  imageAlt: "Paysage d’hiver au Canada",
});

const cards = [
  {
    href: "/etudier",
    title: "Étudier au Canada",
    text: "Clarifie le projet, le budget et les documents avant de déposer une demande.",
    image: "/images/people-6027028_1280.jpg",
    alt: "Étudiants réunis sur un campus",
  },
  {
    href: "/admission",
    title: "Admission et permis",
    text: "De l’école désignée au permis d’études, puis vers la résidence permanente.",
    image: "/images/college-students-3990783_1280.jpg",
    alt: "Étudiants qui marchent sur un campus",
  },
  {
    href: "/logement",
    title: "Logement",
    text: "Comprendre le 3½, comparer les villes et éviter un loyer trop lourd.",
    image: "/images/campus-347285_1280.jpg",
    alt: "Bâtiments d’un campus",
  },
  {
    href: "/cout-de-la-vie",
    title: "Coût de la vie",
    text: "Transport, saisons, courses et sorties : ce qui fait vraiment bouger le budget.",
    image: "/images/dollarCA.jpg",
    alt: "Billets de dollars canadiens",
  },
];

const steps = [
  { n: "01", title: "Avant", text: "Projet, école, budget, preuves de fonds.", href: "/etudier" },
  { n: "02", title: "Admission", text: "Lettre d’acceptation, puis permis d’études.", href: "/admission" },
  { n: "03", title: "Sur place", text: "Logement, ville, rythme de vie.", href: "/logement" },
  { n: "04", title: "Après", text: "Permis postdiplôme, puis résidence permanente.", href: "/admission#residence" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-maple uppercase">
            Étudiants internationaux
          </p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
            Prépare tes études au Canada, avant de payer quoi que ce soit.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            StudyPathwayCA rassemble les étapes utiles pour choisir une école, estimer
            le budget et comprendre le permis d’études. Le but : éviter les frais
            surprises et les promesses trop belles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/etudier" className="btn btn-primary">
              Commencer
            </Link>
            <Link href="/villes" className="btn btn-ghost">
              Choisir une ville
            </Link>
          </div>
        </div>
        <figure className="relative">
          <div className="relative aspect-[4/5] overflow-hidden border border-line sm:aspect-[5/4]">
            <Image
              src="/images/Neige.jpg"
              alt="Paysage d’hiver au Canada"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="absolute bottom-4 left-4 bg-paper-2 px-3 py-2 text-sm text-ink">
            Find your way — un guide, pas une agence.
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-line bg-paper-2">
        <ol className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="bg-paper-2 px-5 py-6">
              <Link href={step.href} className="block">
                <span className="font-display text-sm text-maple">{step.n}</span>
                <span className="mt-2 block font-display text-2xl text-ink">{step.title}</span>
                <span className="mt-1 block text-ink-soft">{step.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl text-ink">Les guides</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {cards.map((card) => (
            <MediaCard key={card.href} {...card} />
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-ink-soft">
          {guides
            .filter((guide) => guide.href === "/villes" || guide.href === "/culture")
            .map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="font-semibold text-maple">
                  {guide.label}
                </Link>
                <span> — {guide.description}</span>
              </li>
            ))}
        </ul>
      </section>

      <section id="a-propos" className="mx-auto grid max-w-6xl gap-8 px-5 pb-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative min-h-64 overflow-hidden border border-line">
          <Image
            src="/images/people-6027028_1280.jpg"
            alt="Groupe d’étudiants"
            fill
            sizes="(min-width: 768px) 35vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink">À propos</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              StudyPathwayCA aide à traverser le parcours d’études au Canada : démarches,
              vie étudiante, programmes et établissements. Les pages s’appuient sur les
              sources officielles, surtout IRCC, et sur des repères concrets pour le
              logement et le quotidien.
            </p>
            <p>
              Le site ne remplace pas le site de l’école ni celui d’Immigration, Réfugiés
              et Citoyenneté Canada. Les frais, les heures de travail et les preuves de
              fonds changent. Chaque chiffre ici est un ordre de grandeur à revérifier.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
