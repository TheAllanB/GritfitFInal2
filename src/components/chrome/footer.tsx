import Link from "next/link";
import { Magnetic } from "@/components/motion/magnetic";

const SOCIALS = [
  { label: "IG", href: "#" },
  { label: "FB", href: "#" },
  { label: "X", href: "#" },
];

const COLUMNS = [
  {
    title: "Divisions",
    links: [
      { label: "Strength Club", href: "/sc" },
      { label: "RUSH", href: "/rush" },
      { label: "Essential Recovery", href: "/er" },
    ],
  },
  {
    title: "Train",
    links: [
      { label: "Offerings", href: "/train/offerings" },
      { label: "Coaches", href: "/train/coaches" },
      { label: "Testimonials", href: "/train/testimonials" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Membership", href: "/membership" },
      { label: "Amenities", href: "/amenities" },
      { label: "First Timers", href: "/first-timers" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-px border-t border-hairline bg-ink px-8 pb-10 pt-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* brand */}
        <div>
          <p className="font-display text-5xl font-bold tracking-[0.04em] text-bone">
            GRITFIT
          </p>
          <p className="mt-5 max-w-xs font-mono text-[0.7rem] uppercase leading-[2.2] tracking-[0.16em] text-dim">
            <span className="text-bone">LIFT.</span> RUN.{" "}
            <span className="text-bone">FIGHT.</span> FLY.{" "}
            <span className="text-bone">STRETCH.</span> RECOVER.{" "}
            <span className="text-gold">AND MORE.</span>
          </p>
          <div className="mt-7 flex gap-3 text-muted">
            {SOCIALS.map((s) => (
              <Magnetic key={s.label} strength={0.5}>
                <a
                  href={s.href}
                  data-cursor="enter"
                  data-cursor-label=""
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline font-mono text-[0.65rem] tracking-[0.1em] transition-colors hover:border-gold/50 hover:text-gold"
                >
                  {s.label}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* nav columns */}
        {COLUMNS.map((col) => (
          <nav key={col.title} className="flex flex-col gap-4">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-emerald-light">
              {col.title}
            </p>
            {col.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-cursor="enter"
                data-cursor-label=""
                className="font-sans text-sm text-muted transition-colors hover:text-bone"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      {/* hours + contact strip */}
      <div className="mx-auto mt-16 grid max-w-[1400px] grid-cols-1 gap-8 border-t border-hairline pt-8 md:grid-cols-3">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-dim">
            Hours
          </p>
          <p className="mt-3 font-sans text-sm text-muted">
            Mon–Fri &nbsp;6:00 – 22:00
            <br />
            Sat–Sun &nbsp;7:00 – 20:00
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-dim">
            Contact
          </p>
          <p className="mt-3 font-sans text-sm text-muted">
            hello@gritfit.com
            <br />
            +1 234 567 890
          </p>
        </div>
        <div className="md:text-right">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-gold">
            N 40.74° · W 73.98°
          </p>
          <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
            Est. 2026 — The Lux Club
          </p>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-[1400px] font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
        © 2026 GRITFIT — All rights reserved.
      </p>
    </footer>
  );
}
