"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/journey", label: "The Journey" },
  { href: "/how-to-look", label: "How to Look" },
  { href: "/compare", label: "Compare" },
  { href: "/train-your-eye", label: "Train Your Eye" },
  { href: "/glossary", label: "Glossary" },
  { href: "/scholarship", label: "Scholarship" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
  });

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "border-b border-ivory/5 bg-charcoal/80 py-4 backdrop-blur-xl"
          : "bg-transparent py-6"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-2xl font-light tracking-[0.15em] text-ivory transition-colors group-hover:text-gold">
            Athenæum
          </span>
          <span className="editorial-caption mt-0.5 opacity-60">
            Art History as Story
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "editorial-caption relative transition-colors hover:text-gold",
                pathname === link.href ? "text-gold" : "text-ivory/70"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 right-0 h-px bg-gold"
                />
              )}
            </Link>
          ))}
          <Link
            href="/journey"
            className="editorial-caption border border-gold/40 px-4 py-2 text-gold transition-all hover:bg-gold/10"
          >
            Begin the Story
          </Link>
        </div>

        <button
          type="button"
          className="text-ivory md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-ivory/10 bg-charcoal/95 px-6 py-8 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-xl text-ivory"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
