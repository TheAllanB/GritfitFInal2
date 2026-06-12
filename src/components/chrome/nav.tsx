"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";

type Sub = { label: string; href: string };
type NavItemDef = { label: string; href: string; items?: Sub[] };

const LEFT: NavItemDef[] = [
  {
    label: "Strength Club",
    href: "/sc",
    items: [
      { label: "About Strength Club", href: "/sc/about" },
      { label: "Offerings", href: "/sc" },
    ],
  },
  {
    label: "RUSH",
    href: "/rush",
    items: [
      { label: "About RUSH", href: "/rush/about" },
      { label: "Offerings", href: "/rush" },
    ],
  },
  {
    label: "Essential Recovery",
    href: "/er",
    items: [
      { label: "About Recovery", href: "/er/about" },
      { label: "Offerings", href: "/er" },
    ],
  },
];

const RIGHT: NavItemDef[] = [
  {
    label: "Trainings",
    href: "/train/offerings",
    items: [
      { label: "Offerings", href: "/train/offerings" },
      { label: "Meet the Coaches", href: "/train/coaches" },
      { label: "Testimonials", href: "/train/testimonials" },
    ],
  },
  {
    label: "Amenities",
    href: "/amenities",
    items: [
      { label: "About Amenities", href: "/amenities/about" },
      { label: "Offerings", href: "/amenities" },
    ],
  },
];

/** Desktop nav item with hover-revealed dropdown. */
function NavItem({ item, align = "left" }: { item: NavItemDef; align?: "left" | "right" }) {
  return (
    <div className="group relative">
      <Magnetic strength={0.35}>
        <Link
          href={item.href}
          data-cursor="enter"
          className="relative inline-block py-1 font-sans text-[0.72rem] uppercase tracking-[0.13em] text-bone/85 transition-colors hover:text-bone"
        >
          {item.label}
          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        </Link>
      </Magnetic>

      {item.items && (
        <div
          className={cn(
            "pointer-events-none absolute top-full z-50 pt-4 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <div className="min-w-[13rem] border border-hairline bg-surface/95 p-2 backdrop-blur-md">
            {item.items.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                data-cursor="enter"
                className="block whitespace-nowrap px-3 py-2.5 font-sans text-[0.7rem] uppercase tracking-[0.1em] text-muted transition-colors hover:bg-raised hover:text-gold"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const allMobile = [...LEFT, ...RIGHT];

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
            <NavItem key={l.href} item={l} align="left" />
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
            <NavItem key={l.href} item={l} align="right" />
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

      {/* mobile fullscreen menu with nested sub-items */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-0 z-0 flex flex-col gap-5 overflow-y-auto bg-ink px-8 pb-16 pt-28 md:hidden"
          >
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-emerald-light">
              [ Navigate ]
            </span>
            {allMobile.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.05 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-3xl font-medium text-bone"
                >
                  {l.label}
                </Link>
                {l.items && (
                  <div className="mt-2 flex flex-col gap-1 border-l border-hairline pl-4">
                    {l.items.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setOpen(false)}
                        className="py-1 font-sans text-xs uppercase tracking-[0.1em] text-muted"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
            <Link
              href="/membership"
              onClick={() => setOpen(false)}
              className="mt-2 w-fit border border-gold/55 px-6 py-3 font-sans text-xs uppercase tracking-[0.16em] text-gold"
            >
              Join Club
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
