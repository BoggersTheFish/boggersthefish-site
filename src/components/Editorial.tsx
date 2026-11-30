import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      <ArrowUpRight size={15} aria-hidden="true"/>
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
      <div>
        <p className="catalogue-label">{project.category} · {project.status}</p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
      </div>
      <ArrowUpRight className="catalogue-arrow" size={18} aria-hidden="true"/>
    </Link>
  );
}
