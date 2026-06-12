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

export type ClassItem = {
  index: string;
  name: string;
  sub: string;
  blurb: string;
  href?: string;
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

export const rush = {
  kicker: "RUSH by GRITFIT",
  coords: "Move with Meaning",
  headlineLead: "Move with",
  headlineAccent: "meaning.",
  philosophy:
    "RUSH is our signature training system. One day you're chasing pace and fighting fatigue. The next you're under the bar, building strength. Then you're learning a new skill, finding range through movement, or slowing down long enough to recover and come back stronger. Every class has a purpose. Every session fits the bigger picture. Push hard. Move freely. Recover well. Come back better. This is RUSH.",
  classes: [
    {
      index: "01",
      name: "PEAK",
      sub: "Conditioning · Strength · Hybrid",
      blurb:
        "Push your aerobic engine and build strength under real effort. ENDURE, STRENGTH BUILD, and HYBRID — structured, progressive, relentless.",
      href: "/rush/peak",
    },
    {
      index: "02",
      name: "FLOW",
      sub: "Reset · Rebuild · Reconnect",
      blurb:
        "A curated mix of yoga, movement, and dance to balance your training, restore the body, and sharpen the mind. Breath, mobility, and mindfulness.",
      href: "/rush/flow",
    },
    {
      index: "03",
      name: "SKILLAB",
      sub: "Combat · Calisthenics · Running",
      blurb:
        "A performance system built on combat, calisthenics, movement, foundation, and running. Sharpen technique, control, and real-world power.",
      href: "/rush/skilllab",
    },
  ] satisfies ClassItem[],
  cta: {
    label: "Ready to move?",
    headline: "Every session fits the bigger picture.",
    primary: { label: "Request Membership", href: "/membership" } as Cta,
    ghost: { label: "View Classes", href: "/rush/peak" } as Cta,
  },
};

export const peak = {
  kicker: "RUSH / PEAK",
  coords: "Conditioning · Strength · Hybrid",
  headlineLead: "Build capacity.",
  headlineAccent: "Go further.",
  classes: [
    {
      index: "01",
      name: "ENDURE",
      sub: "45-MIN CONDITIONING",
      blurb:
        "A 45-minute conditioning class built to push your aerobic engine and expand your endurance under real effort. Every session blends aerobic base work, threshold training, anaerobic intervals, and minimal-load strength. Designed for all levels.",
    },
    {
      index: "02",
      name: "STRENGTH BUILD",
      sub: "45-MIN RESISTANCE",
      blurb:
        "A 45-minute resistance training session focused on compound strength, controlled isolation work, and targeted accessories. Every session is part of a 6-week cycle designed with purpose. Structured. Challenging. Progressive.",
    },
    {
      index: "03",
      name: "HYBRID",
      sub: "45-MIN HYBRID",
      blurb:
        "A 45-minute session where strength meets conditioning. Built on strength work and ENDURE conditioning principles, it blends resistance training with aerobic and anaerobic effort. Strong. Fast. Unstoppable.",
    },
  ] satisfies ClassItem[],
  closers: [
    "Build capacity. Stay composed. Go further.",
    "Train with intent. Build strength that lasts.",
    "Strong. Fast. Unstoppable.",
  ],
  cta: {
    label: "Ready to Start?",
    headline: "Train with intent. Build strength that lasts.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "View More", href: "/rush" } as Cta,
  },
};

export type Tier = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  featured?: boolean;
};

export const membership = {
  kicker: "Membership",
  coords: "Choose your commitment",
  headlineLead: "Choose your",
  headlineAccent: "commitment.",
  tiers: [
    {
      name: "Open Gym",
      price: "—",
      tagline: "Start where you are",
      features: [
        "Access to the club during operating hours + amenities",
        "Choice of Classes or Strength Club",
        "First class complimentary with required assessment",
        "One complimentary class with personal trainer guidance",
        "Nutrition counselling included",
      ],
    },
    {
      name: "Platinum",
      price: "—",
      tagline: "The full experience",
      featured: true,
      features: [
        "Unlimited access to both Classes and Strength Club + amenities",
        "First class complimentary with required assessment",
        "One complimentary class with personal trainer guidance",
        "Nutrition counselling included",
      ],
    },
    {
      name: "VIP",
      price: "—",
      tagline: "Everything, uncapped",
      features: [
        "Unlimited Classes, Strength Club + amenities + sauna & cold plunge (based on duration)",
        "First class complimentary with required assessment",
        "Personal trainer guidance included (not limited to one)",
        "Nutrition counselling included",
      ],
    },
  ] satisfies Tier[],
  footnote: "All memberships must be purchased at the club.",
};

export type RecoveryMethod = {
  index: string;
  name: string;
  dosage: string;
  temp: "warm" | "cold" | "neutral";
  blurb: string;
  closer: string;
};

export const er = {
  kicker: "Essential Recovery",
  coords: "Where recovery hits different",
  headlineLead: "Where recovery",
  headlineAccent: "hits different.",
  intro:
    "Heat. Cold. Repeat. Move between infrared heat and cold immersion — two extremes, one purpose. Designed to support physical recovery, improve circulation, and build mental resilience through controlled exposure to stress. What changes when you learn to stay calm in the extremes?",
  methods: [
    {
      index: "01",
      name: "Infrared Sauna",
      dosage: "2–3× / WK · 10–15 MIN",
      temp: "warm",
      blurb:
        "Deep, soothing heat to relax muscles, recharge the body, and prepare for what's next. Controlled thermal stress stimulates heat-shock proteins and adaptation across cardiovascular function, recovery, and mental well-being. You don't avoid discomfort — you work through it.",
      closer: "Heat. Discipline. Adaptation.",
    },
    {
      index: "02",
      name: "Cold Plunge",
      dosage: "2–3× / WK · 2–3 MIN",
      temp: "cold",
      blurb:
        "Deliberate cold exposure to reduce post-workout soreness and bring the body back to baseline after intense training. Linked with improved stress tolerance, alertness, and sleep quality. Discomfort is expected — shivering is part of the adaptation.",
      closer: "Cool down with purpose.",
    },
    {
      index: "03",
      name: "Massage",
      dosage: "By Appointment",
      temp: "neutral",
      blurb:
        "An appointment-based massage room designed to support muscle recovery, reduce tension, and help you move and feel better between training sessions.",
      closer: "Recover with intention.",
    },
  ] satisfies RecoveryMethod[],
  cta: {
    label: "Ready to Recover?",
    headline: "Heat. Cold. Reset.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "View Memberships", href: "/membership" } as Cta,
  },
};
