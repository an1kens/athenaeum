import Link from "next/link";
import type { ReactNode } from "react";

export function TopBar({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
      <Link href="/" className="font-display text-2xl tracking-[0.06em] text-ivory hover:text-gold">
        Athenæum
      </Link>
      <nav aria-label="Where you are" className="editorial-caption flex min-w-0 flex-wrap justify-end gap-x-2 text-right">
        {trail.map((t, i) => (
          <span key={t.label} className="flex items-center gap-2">
            {i > 0 && <span className="text-beige/30">/</span>}
            {t.href ? (
              <Link href={t.href} className="hover:text-gold">
                {t.label}
              </Link>
            ) : (
              <span className="text-ivory/90">{t.label}</span>
            )}
          </span>
        ))}
      </nav>
    </header>
  );
}

/** An arched museum doorway with a glimpse of what hangs inside. */
export function ArchDoor({
  href,
  image,
  label,
  children,
  className = "",
}: {
  href: string;
  image?: string;
  label: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} aria-label={label} className={`group block ${className}`}>
      <div className="arch relative aspect-[3/4.4] overflow-hidden border border-gold/30 bg-[#0f0d0b] p-2 transition-colors duration-500 group-hover:border-gold/80">
        <div className="arch relative h-full w-full overflow-hidden">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt=""
              loading="lazy"
              className="h-full w-full scale-105 object-cover opacity-60 brightness-75 transition duration-700 ease-out group-hover:scale-100 group-hover:opacity-100 group-hover:brightness-100"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(180deg,#f2f0eb,#d9d6cf)] opacity-70 transition duration-700 group-hover:opacity-100">
              <div className="h-[34%] w-[46%] border-[6px] border-[#cfcac0] shadow-[0_8px_24px_rgba(0,0,0,0.12)]" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,214,160,0.25),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        </div>
      </div>
      {children}
    </Link>
  );
}
