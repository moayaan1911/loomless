import Link from "next/link";

import { LINKS, SITE } from "@/lib/seo";

/** Site footer: every route, the source, and the honest desktop status. */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <h3>LoomLess</h3>
            <p className="small-note" style={{ maxWidth: "30ch" }}>
              {SITE.tagline}. Free, open source, and running entirely on your own
              machine.
            </p>
          </div>

          <div>
            <h3>Product</h3>
            <ul>
              <li>
                <Link href={LINKS.studio} target="_blank" rel="noopener noreferrer">
                  Studio for Chrome
                </Link>
              </li>
              <li>
                <Link href={LINKS.releases} target="_blank" rel="noopener noreferrer">
                  Releases
                </Link>
              </li>
              <li>
                <Link href={LINKS.desktopLegacy} target="_blank" rel="noopener noreferrer">
                  macOS app v1.0.0 (not maintained)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Learn</h3>
            <ul>
              <li>
                <Link href={LINKS.faq}>Questions</Link>
              </li>
              <li>
                <Link href={LINKS.free}>Free screen recorder</Link>
              </li>
              <li>
                <Link href={LINKS.chrome}>Chrome screen recorder</Link>
              </li>
              <li>
                <Link href={LINKS.mac}>Screen recorder for Mac</Link>
              </li>
              <li>
                <Link href={LINKS.privacy}>Privacy policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Elsewhere</h3>
            <ul>
              <li>
                <Link href={LINKS.repo} target="_blank" rel="noopener noreferrer">
                  GitHub
                </Link>
              </li>
              <li>
                <Link href={LINKS.x} target="_blank" rel="noopener noreferrer">
                  X
                </Link>
              </li>
              <li>
                <Link href={LINKS.peerlist} target="_blank" rel="noopener noreferrer">
                  Peerlist
                </Link>
              </li>
              <li>
                <Link href={LINKS.author} target="_blank" rel="noopener noreferrer">
                  moayaan.com
                </Link>
              </li>
              <li>
                <Link href={LINKS.donate} target="_blank" rel="noopener noreferrer">
                  Support the work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <span>
            &copy; {year} {SITE.name}. MIT licensed, built by {SITE.author.alternateName}.
          </span>
          <span>No analytics on this site. No cookies. No tracking.</span>
        </div>
      </div>
    </footer>
  );
}
