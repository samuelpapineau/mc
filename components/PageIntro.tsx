import type { ReactNode } from "react";

// Repeatable page heading used on every page.
interface Props {
  title: string;
  children?: ReactNode;
  updated?: string;
}

export default function PageIntro({ title, children, updated }: Props) {
  return (
    <div className="intro">
      <h1>{title}</h1>
      {children && <p className="intro__text">{children}</p>}
      {updated && <p className="intro__meta">Last updated {updated}</p>}
    </div>
  );
}
