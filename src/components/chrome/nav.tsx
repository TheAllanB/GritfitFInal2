"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";

const LEFT = [
  { label: "Strength Club", href: "/sc" },
  { label: "RUSH", href: "/rush" },
  { label: "Essential Recovery", href: "/er" },
];
const RIGHT = [
  { label: "Trainings", href: "/train/offerings" },
  { label: "Amenities", href: "/amenities" },
];

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <Magnetic strength={0.4}>
      <Link
        href={href}
        data-cursor="enter"
        className="group relative inline-block font-sans text-[0.72rem] uppercase tracking-[0.13em] text-bone/85 transition-colors hover:text-bone"
      >
        {label}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
      </Link>
    </Magnetic>
  );
}

/** Centered split navbar: GRITFIT wordmark flanked by division + utility links. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      {/* warm bronze top strip */}
      <div className="h-[5px] w-full bg-[linear-gradient(90deg,#1a140a,#3a2c14,#1a140a)]" />

      <motion.nav
        animate={{
          backgroundColor: scrolled ? "rgba(6,11,9,0.72)" : "rgba(6,11,9,0)",
          paddingTop: scrolled ? 14 : 22,
          paddingBottom: scrolled ? 14 : 22,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-8 backdrop-blur-md transition-shadow",
          scrolled
            ? "border-b border-gold/25"
            : "border-b border-transparent",
        )}
      >
        {/* left */}
        <div className="flex items-center gap-7">
          {LEFT.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
        </div>

        {/* center wordmark */}
        <Magnetic strength={0.25}>
          <Link
            href="/"
            data-cursor="enter"
            className="font-display text-[1.8rem] font-bold leading-none tracking-[0.04em] text-bone"
          >
            GRITFIT
          </Link>
        </Magnetic>

        {/* right */}
        <div className="flex items-center justify-end gap-7">
          {RIGHT.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
          <Magnetic strength={0.4}>
            <Link
              href="/membership"
              data-cursor="enter"
              data-cursor-label="JOIN →"
              className="border border-gold/55 px-5 py-2.5 font-sans text-[0.72rem] uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Join Club
            </Link>
          </Magnetic>
        </div>
      </motion.nav>
    </header>
  );
}
