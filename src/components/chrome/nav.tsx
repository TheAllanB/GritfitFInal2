"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
const ALL = [...LEFT, ...RIGHT, { label: "Join Club", href: "/membership" }];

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

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <div className="h-[5px] w-full bg-[linear-gradient(90deg,#1a140a,#3a2c14,#1a140a)]" />

      <motion.nav
        animate={{
          backgroundColor:
            scrolled || open ? "rgba(6,11,9,0.72)" : "rgba(6,11,9,0)",
          paddingTop: scrolled ? 14 : 20,
          paddingBottom: scrolled ? 14 : 20,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative z-10 flex items-center justify-between px-6 backdrop-blur-md md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6 md:px-8",
          scrolled ? "border-b border-gold/25" : "border-b border-transparent",
        )}
      >
        {/* left (desktop) */}
        <div className="hidden items-center gap-7 md:flex">
          {LEFT.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
        </div>

        {/* center wordmark */}
        <Magnetic strength={0.25}>
          <Link
            href="/"
            data-cursor="enter"
            className="font-display text-[1.6rem] font-bold leading-none tracking-[0.04em] text-bone md:text-[1.8rem]"
          >
            GRITFIT
          </Link>
        </Magnetic>

        {/* right (desktop) */}
        <div className="hidden items-center justify-end gap-7 md:flex">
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

        {/* burger (mobile) */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "h-px bg-bone transition-all duration-300",
              open ? "w-6 translate-y-[3.5px] rotate-45" : "w-6",
            )}
          />
          <span
            className={cn(
              "h-px bg-bone transition-all duration-300",
              open ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4",
            )}
          />
        </button>
      </motion.nav>

      {/* mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-0 z-0 flex flex-col justify-center gap-2 bg-ink px-8 pt-24 md:hidden"
          >
            <span className="mb-6 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-emerald-light">
              [ Navigate ]
            </span>
            {ALL.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.05 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-serif text-4xl font-medium text-bone"
                >
                  {l.label}
                  {l.label === "Join Club" && (
                    <span className="text-gold">.</span>
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
