import Link from "next/link";
import type { Metadata } from "next";

export function archiveRedirectMetadata(href: string): Metadata {
  return {
    title: "Page moved",
    robots: { index: false, follow: true },
    alternates: { canonical: href },
  };
}

export function ArchiveRedirect({ href, title }: { href: string; title: string }) {
  const target = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${href}`;
  return (
    <div className="shell">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <h1>Page moved</h1>
      <p>Continue to <Link href={href}>{title}</Link>.</p>
    </div>
  );
}
