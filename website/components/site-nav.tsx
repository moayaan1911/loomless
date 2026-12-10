import Image from "next/image";
import Link from "next/link";

import { LINKS } from "@/lib/seo";

/**
 * The bar across the top. Four text destinations plus one solid action, because
 * the extension install is the only thing the site is selling.
 */
export default function SiteNav() {
  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <Link href="/" className="nav-mark" aria-label="LoomLess home">
          <Image src="/loomless-icon.png" alt="" width={26} height={26} priority />
          LoomLess
        </Link>

        <div className="nav-links">
          <Link href={LINKS.free}>Free screen recorder</Link>
          <Link href={LINKS.chrome}>Chrome recorder</Link>
          <Link href={LINKS.faq}>FAQ</Link>
          <Link href={LINKS.repo} target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
        </div>

        <Link
          href={LINKS.studio}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid"
        >
          Add to Chrome
        </Link>
      </div>
    </nav>
  );
}
