import Image from "next/image";
import { GuidePager, GuideTrail } from "@/components/GuideSequence";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Où étudier au Canada : Toronto, Montréal, Vancouver",
  description:
    "Comparer Toronto, Montréal, Vancouver, Calgary et Ottawa : loyers, climat, emplois et vie étudiante.",
  path: "/villes",
  image: "/images/TorontoWriting.jpg",
  imageAlt: "Rue de Toronto",
});

const cities = [
  {
    id: "toronto",
    title: "Toronto, Ontario",
    kicker: "Le rythme le plus large",
    image: "/images/TorontoWriting.jpg",
    alt: "Rue de Toronto",
    text: "La plus grande ville du pays. Quartiers très différents les uns des autres, beaucoup d’emplois, et une vie qui ne s’arrête pas tôt. Le loyer et les déplacements sont le prix de ce rythme.",
    plus: "Emplois, diversité, sorties.",
    minus: "Logement cher, circulation dense.",
  },
  {
    id: "montreal",
    title: "Montréal, Québec",
    kicker: "La ville francophone des festivals",
    image: "/images/Montreal.jpg",
    alt: "Montréal",
    text: "Une ambiance plus européenne, un français présent partout, et un coût de la vie plus doux que Toronto ou Vancouver. L’hiver, lui, ne fait pas de cadeau.",
    plus: "Loyer plus abordable, culture, francophonie.",
    minus: "Hivers longs, emploi compétitif dans certains domaines.",
  },
  {
    id: "vancouver",
    title: "Vancouver, Colombie-Britannique",
    kicker: "Entre mer et montagnes",
    image: "/images/Vancouver.jpg",
    alt: "Bord de mer à Vancouver",
    text: "Le climat est le plus doux des grandes villes, et la nature commence à la sortie du bus. Le logement y est parmi les plus chers du pays.",
    plus: "Climat, paysages, vie dehors.",
    minus: "Loyers très élevés, emploi sélectif.",
  },
  {
    id: "calgary",
    title: "Calgary, Alberta",
    kicker: "Une économie qui paie",
    image: "/images/SnowIce.jpg",
    alt: "Paysage d’hiver",
    text: "Une ville tournée vers l’énergie et les salaires. Utile si le métier vise ce secteur. Les hivers sont froids, et l’économie suit encore beaucoup le pétrole.",
    plus: "Salaires, impôts provinciaux plus bas.",
    minus: "Froid, dépendance au secteur de l’énergie.",
  },
  {
    id: "ottawa",
    title: "Ottawa, Ontario",
    kicker: "La capitale, plus calme",
    image: "/images/OttawaParliement.jpg",
    alt: "Édifices du Parlement à Ottawa",
    text: "Une ville d’institutions, sûre, avec un bon équilibre entre études et quotidien. Moins de bruit que Toronto ou Montréal, et c’est précisément son intérêt.",
    plus: "Sécurité, institutions, qualité de vie.",
    minus: "Moins d’agitation le soir.",
  },
];

export default function VillesPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/villes"
        kicker="Où vivre"
        title="Cinq villes pour commencer"
        lede="Chaque ville a son prix, sa langue du quotidien et son hiver. Le bon choix est celui qui tient avec ton programme et ton budget, pas seulement avec la photo."
      />
      <GuideTrail href="/villes" />
      <div className="mt-8 space-y-10">
        {cities.map((city) => (
          <section id={city.id} key={city.id} className="border border-line bg-paper-2">
            <div className="relative aspect-[16/9]">
              <Image
                src={city.image}
                alt={city.alt}
                fill
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-maple uppercase">{city.kicker}</p>
              <h2 className="mt-2 font-display text-3xl text-ink">{city.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{city.text}</p>
              <p className="mt-3 text-ink">
                <strong>Atouts.</strong> {city.plus}
              </p>
              <p className="text-ink">
                <strong>Limites.</strong> {city.minus}
              </p>
            </div>
          </section>
        ))}
      </div>
      <GuidePager href="/villes" />
    </article>
  );
}
