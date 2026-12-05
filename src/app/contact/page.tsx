import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contacter StudyPathwayCA",
  description:
    "Une question sur les études au Canada ? Écris à StudyPathwayCA. Le message s’ouvre dans ton application de courriel.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/contact"
        kicker="Écrire"
        title="Contact"
        lede="Une question sur les guides, une précision, une correction. Décris ta situation le plus concrètement possible."
      />
      <ContactForm />
    </article>
  );
}
