import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { readingPath } from "@/content/pathway";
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
            Find your way
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-line bg-paper-2">
        <ol className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {readingPath.map((step, index) => (
            <li key={step.href} className="bg-paper-2 px-5 py-6">
              <Link href={step.href} className="block">
                <span className="font-display text-sm text-maple">{String(index + 1).padStart(2, "0")}</span>
                <span className="mt-2 block font-display text-2xl text-ink">{step.title}</span>
                <span className="mt-1 block text-ink-soft">{step.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="a-propos" className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[0.8fr_1.2fr]">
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
          </div>
        </div>
      </section>
    </>
  );
}
