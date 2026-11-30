import Link from "next/link";
import { SystemDrawing } from "./SystemDrawing";
import { EnthusiaScene } from "./EnthusiaScene";
import type { CaseStudy } from "@/content/work";
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <header className="page-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <div className="lede">{children}</div>
    </header>
  );
}
export function WorkEntry({ project }: { project: CaseStudy }) {
  return (
    <Link href={`/work/${project.slug}`} className="catalogue-entry">
      <div className="catalogue-art exhibit-art" data-project={project.slug} aria-hidden="true">
        {project.slug === "enthusia" ? (
          <EnthusiaScene sizes="(max-width: 480px) 95vw, 30vw" />
        ) : (
          <SystemDrawing kind={project.visual} />
        )}
      </div>
      <div>
        <p className="catalogue-label">{project.category} · {project.status}</p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
      </div>
      <span className="catalogue-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
