import type { ReactNode } from "react";

export function Outbound({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-maple underline decoration-maple/30 underline-offset-4 hover:decoration-maple"
    >
      {children}
    </a>
  );
}
