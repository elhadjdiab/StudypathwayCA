import type { ReactNode } from "react";

export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-2 border-l-4 border-maple bg-maple/8 px-4 py-3 text-base">
      <p className="font-semibold text-ink">{title}</p>
      <div className="mt-1 text-ink-soft">{children}</div>
    </aside>
  );
}
