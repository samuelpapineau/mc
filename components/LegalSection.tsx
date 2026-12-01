import type { ReactNode } from "react";

// Repeatable heading + text block for the legal pages.
export default function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="legal__section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
