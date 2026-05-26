import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-brown-deep grain">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-16 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-light text-ivory">
              Athenæum
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-beige/80">
              A cinematic journey through civilization in pigment, stone, and
              light. Not a classroom—a museum after hours.
            </p>
          </div>
          <div>
            <p className="editorial-caption mb-4">Explore</p>
            <ul className="space-y-2 text-sm text-ivory/70">
              <li>
                <Link href="/journey" className="hover:text-gold">
                  Chronological Journey
                </Link>
              </li>
              <li>
                <Link href="/how-to-look" className="hover:text-gold">
                  How to Look at Art
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-gold">
                  Compare Paintings
                </Link>
              </li>
              <li>
                <Link href="/train-your-eye" className="hover:text-gold">
                  Train Your Eye
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="hover:text-gold">
                  Glossary
                </Link>
              </li>
              <li>
                <Link href="/scholarship" className="hover:text-gold">
                  Scholarship
                </Link>
              </li>
              <li>
                <Link href="/museum-guide" className="hover:text-gold">
                  Museum Guide
                </Link>
              </li>
              <li>
                <Link href="/how-to-speak" className="hover:text-gold">
                  How to Speak About Art
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="editorial-caption mb-4">Featured Eras</p>
            <ul className="space-y-2 text-sm text-ivory/70">
              <li>
                <Link href="/eras/romanticism" className="hover:text-gold">
                  Romanticism
                </Link>
              </li>
              <li>
                <Link href="/eras/impressionism" className="hover:text-gold">
                  Impressionism
                </Link>
              </li>
              <li>
                <Link href="/eras/post-impressionism" className="hover:text-gold">
                  Post-Impressionism
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-ivory/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="editorial-caption">
            Images via Wikimedia Commons · Educational use
          </p>
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} Athenæum
          </p>
        </div>
      </div>
    </footer>
  );
}
