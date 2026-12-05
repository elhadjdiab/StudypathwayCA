import Image from "next/image";
import Link from "next/link";

export function MediaCard({
  href,
  title,
  text,
  image,
  alt,
  external = false,
}: {
  href: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  external?: boolean;
}) {
  const className =
    "group flex h-full flex-col overflow-hidden border border-line bg-paper-2 transition hover:-translate-y-0.5";
  const inner = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-t-4 border-maple p-5">
        <h3 className="font-display text-2xl leading-tight text-ink">{title}</h3>
        <p className="mt-2 flex-1 text-ink-soft">{text}</p>
        <span className="mt-4 text-sm font-semibold tracking-wide text-maple uppercase">
          Lire
        </span>
      </div>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
