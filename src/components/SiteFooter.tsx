import Link from "next/link";
import { FishMark } from "./FishMark";
import { site } from "@/content/site";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div>
            <Link className="footer-invitation" href="/contact">
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="footer-links">
            <div>
              <p className="eyebrow">Explore</p>
              <Link href="/projects">Selected work</Link>
              <Link href="/research">Research</Link>
              <Link href="/publications">Publications</Link>
              <Link href="/archive">The archive</Link>
            </div>
            <div>
              <p className="eyebrow">Elsewhere</p>
              <a href={site.github}>GitHub ↗</a>
              <a href={site.huggingFace}>Hugging Face ↗</a>
              <a href={`mailto:${site.email}`}>Email ↗</a>
              <Link href="/about">About Ben</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <Link href="/" className="footer-brand">
            <FishMark />
            BoggersTheFish
          </Link>
          <span>© 2026 Ben Michalek</span>
        </div>
      </div>
    </footer>
  );
}
