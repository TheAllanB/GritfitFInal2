/**
 * Typed content for the flagship pages. Copy is ported (mostly verbatim) from
 * the original GRITFIT build; headlines marked with NOTE are designed lines we
 * can swap. Prices/stats marked illustrative are placeholders for the brand.
 */

export type Cta = { label: string; href: string };

export type Division = {
  index: string;
  name: string;
  sub: string;
  blurb: string;
  href: string;
};

export type Stat = {
  to: number;
  prefix?: string;
  suffix?: string;
  pad?: number;
  label: string;
};

export const home = {
  kicker: "The Lux Club",
  coords: "N 40.74° · W 73.98° — EST 2026",
  // NOTE: hero headline — drawn from "built for people who want more from themselves"
  headlineLead: "Built for those who want",
  headlineAccent: "more.",
  essence: "LIFT. RUN. FIGHT. FLY. STRETCH. RECOVER. AND MORE.",
  ctaPrimary: { label: "Request Membership", href: "/membership" } as Cta,
  ctaGhost: { label: "Explore the Club", href: "/sc" } as Cta,

  divisions: [
    {
      index: "01",
      name: "Strength Club",
      sub: "The Floor",
      blurb:
        "Power racks, custom-calibrated plates, and specialized machines designed to push your limits. Structured programming with coaches on the floor.",
      href: "/sc",
    },
    {
      index: "02",
      name: "RUSH",
      sub: "Move with Meaning",
      blurb:
        "Our signature training system — PEAK, FLOW, SKILLAB. Conditioning, mobility, and skill, each session part of a bigger picture.",
      href: "/rush",
    },
    {
      index: "03",
      name: "Essential Recovery",
      sub: "Hits Different",
      blurb:
        "Contrast therapy — infrared heat, cold immersion, massage. Two extremes, one purpose: come back stronger.",
      href: "/er",
    },
  ] satisfies Division[],

  ethos: {
    label: "The Ethos",
    line: "Nothing is given. Everything is earned through hard work.",
    paragraph:
      "Built on a passion for strength, movement, and mindset. A training experience that meets you where you are, pushes you forward, and leaves you better every time.",
  },

  // illustrative brand stats
  stats: [
    { to: 24, suffix: "/7", label: "Member Access" },
    { to: 6, pad: 2, label: "Disciplines" },
    { to: 1, suffix: ":3", label: "Coach Ratio" },
    { to: 150, suffix: "+", label: "Members Cap" },
  ] satisfies Stat[],
};
