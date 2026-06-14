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
  /** One-line summary (cards, galleries). */
  blurb: string;
  /** Full multi-paragraph copy for detail rows; falls back to `blurb`. */
  paras?: string[];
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

/* ------------------------------------------------------------------ */
/* RUSH / FLOW — class listing                                         */
/* ------------------------------------------------------------------ */

export const flow = {
  kicker: "RUSH / FLOW",
  coords: "Reset · Rebuild · Reconnect",
  headlineLead: "Reset, rebuild,",
  headlineAccent: "reconnect.",
  intro:
    "FLOW is a space to reset, rebuild, and reconnect through breath, movement, and mindfulness. A curated mix of yoga, movement, and dance designed to balance your training, restore your body, and sharpen your mind.",
  classes: [
    {
      index: "01",
      name: "AUTHENTIC YOGA",
      sub: "Breath · Stillness",
      blurb:
        "Fluid, mindful movement guided by breath—designed to bring you back to yourself.",
      paras: [
        "Authentic yoga consists of fluid, mindful movement guided by breath—designed to bring you back to yourself.",
        "From foundational postures to creative sequencing, every class offers a different experience of movement, stillness, and awareness.",
        "We begin in stillness. We return to stillness. In between, we move with intention.",
        "Leave grounded. Feel open. Mind clear.",
      ],
    },
    {
      index: "02",
      name: "AUTHENTIC YOGAX",
      sub: "Vinyasa · Heat",
      blurb:
        "A vigorous vinyasa-style practice designed to take your yoga to the next level.",
      paras: [
        "A vigorous vinyasa-style practice designed to take your yoga to the next level—physically and mentally.",
        "Through breath and movement, you'll lengthen the body, build internal heat, and find balance in motion.",
        "Expect to sweat.",
      ],
    },
    {
      index: "03",
      name: "GROUND",
      sub: "Mobility · Recovery",
      blurb:
        "Deep stabiliser work, joint mobility, and connective-tissue health through gentle, intentional movement.",
      paras: [
        "This practice works deep stabiliser muscles, improves joint space and mobility, and restores connective tissue health through gentle movement, deep stretching, and longer holds. Soft balls and rollers are used to release tension, improve fascial tone, and support full-body recovery.",
        "Sessions move slowly and intentionally, blending breath-led movement with moments of stillness to create a moving meditation that enhances flexibility, balance, and body awareness.",
        "It improves strength and athletic performance by building a more mobile, resilient, and balanced body.",
        "Release tension. Restore balance. Move better, longer.",
      ],
    },
    {
      index: "04",
      name: "MOVE",
      sub: "Dance · Expression",
      blurb:
        "A high-energy dance class blending freestyle movement with fitness-driven training.",
      paras: [
        "A high-energy dance class blending freestyle movement with fitness-driven training.",
        "Built on music, rhythm, and expression, this session pushes you to move freely, sweat hard, and train with intensity.",
        "Expect energy. Expect sweat. Move without limits.",
      ],
    },
  ] satisfies ClassItem[],
  cta: {
    label: "Ready to Start?",
    headline: "Move freely. Recover well.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "View More", href: "/rush" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* RUSH / SKILLAB — class listing                                      */
/* ------------------------------------------------------------------ */

export const skilllab = {
  kicker: "RUSH / SKILLAB",
  coords: "Combat · Calisthenics · Running",
  headlineLead: "Master the",
  headlineAccent: "skill.",
  intro:
    "SKILLAB is a performance training system built on combat, calisthenics, movement, foundation, and running.",
  classes: [
    {
      index: "01",
      name: "FIGHT",
      sub: "Boxing · MMA",
      blurb:
        "A skill-based boxing and MMA class built to sharpen technique, movement, and control. Open to all levels.",
      paras: [
        "A skill-based boxing and MMA class built to sharpen technique, movement, and control. Open to all levels.",
        "We focus on fundamentals, combinations, footwork, and defensive skills, blended with conditioning and pad work to build real fight capability.",
        "Every session is structured, high-energy, and progressive—coaching you through skill, intensity, and precision under pressure.",
        "Expect sweat, focus, and challenge. Leave sharper, stronger, and more confident in how you move and carry yourself.",
      ],
    },
    {
      index: "02",
      name: "BARLETHICS",
      sub: "Calisthenics",
      blurb:
        "Relative strength, movement control, and skill progression under fatigue—using only bodyweight.",
      paras: [
        "A skill-based calisthenics class built to develop relative strength, movement control, and skill progression under fatigue using only bodyweight training.",
        "Open to all levels—from beginners building foundations to advanced athletes refining performance.",
      ],
    },
    {
      index: "03",
      name: "FOUNDATION",
      sub: "Technique · Form",
      blurb:
        "Coaching-led class teaching form, technique, and the movement fundamentals behind compound lifts.",
      paras: [
        "FOUNDATION is a coaching-led class focused on teaching form, technique, and movement fundamentals for complex training and compound lifts. It builds a strong base for long-term performance in a group setting.",
        "It is for anyone who wants to learn, refine, or rebuild their training—beginners to experienced lifters.",
        "We break down key movement patterns with clear coaching cues, progressions, and corrections, focusing on quality over intensity.",
        "Expect learning and detail. Leave moving better, lifting with confidence, and built on strong fundamentals.",
      ],
    },
    {
      index: "04",
      name: "MOVEMENT",
      sub: "Mobility · Control",
      blurb:
        "Improve how you move, not just how you train—extended ranges, slow eccentrics, and correctives.",
      paras: [
        "MOVEMENT is a class designed to improve how you move, not just how you train.",
        "Using a variety of equipment and free weights, we work through extended ranges of motion, slow eccentric loading, isometrics, and corrective exercises to build stronger, more resilient tissue and better movement quality.",
        "This class is for all levels—anyone who wants to move better, feel better, and build long-term athletic capacity.",
        "Expect control, time under tension, and deep soreness. Leave feeling stronger, more athletic, and moving with ease.",
      ],
    },
    {
      index: "05",
      name: "FORGE",
      sub: "Strength",
      blurb:
        "Strength-focused work developing the specific movement patterns calisthenics demands.",
      paras: [
        "FORGE is a strength-focused class built to develop the specific movement patterns needed for calisthenics.",
        "Using a mix of weights and resistance training, we build pushing, pulling, core, and stability strength that carries directly into bodyweight performance.",
        "This class is for all levels.",
        "Expect focused work, progressive overload, and purposeful training.",
      ],
    },
    {
      index: "06",
      name: "FORCEX",
      sub: "Combat · Power",
      blurb:
        "A combat-inspired performance class building endurance, explosive strength, and real-world power.",
      paras: [
        "FORCEX is a combat-inspired performance class built to develop endurance, explosive strength, and real-world power.",
        "We combine conditioning, power work, and fight-based movement to build speed, resilience, and control under fatigue.",
        "This class is for all levels.",
        "Expect intensity, focus, and high output. Leave stronger, faster, and built for performance.",
      ],
    },
    {
      index: "07",
      name: "RUNNING DIVISION",
      sub: "Endurance · Track",
      blurb:
        "Built for every level—train pace, build endurance, and progress through structured sessions.",
      paras: [
        "Whether you're just starting out or already chasing PBs, the Running Division is built for every level. We train pace. We build endurance. We sharpen on the track and progress through structured sessions that make every run count.",
        "We start together at the club. We warm up as one. But once we hit the road—that's where work happens.",
        "Run smarter. Run stronger. Run together.",
      ],
    },
  ] satisfies ClassItem[],
  cta: {
    label: "Ready to Start?",
    headline: "Sharper. Stronger. Built for performance.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "View More", href: "/rush" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* About pages (slim editorial templates)                             */
/* ------------------------------------------------------------------ */

export type AboutContent = {
  kicker: string;
  signature: string;
  headlineLead: string;
  headlineAccent: string;
  paragraphs: string[];
  cta?: { label: string; headline: string; primary: Cta; ghost?: Cta };
};

export const rushAbout: AboutContent = {
  kicker: "About RUSH",
  signature: "The Science of RUSH",
  headlineLead: "Every class has a",
  headlineAccent: "purpose.",
  paragraphs: [
    "RUSH is our signature training system — every training model, strength, hybrid, endurance, skill work, and movement flow, combined into one structured performance method.",
    "One day you're chasing pace and fighting fatigue. The next you're under the bar, building strength. Then you're learning a new skill, finding range through movement, or slowing down long enough to recover and come back stronger.",
    "Every session fits the bigger picture. Push hard. Move freely. Recover well. Come back better. This is RUSH.",
  ],
  cta: {
    label: "Explore RUSH",
    headline: "Find your discipline.",
    primary: { label: "View Classes", href: "/rush" } as Cta,
    ghost: { label: "Request Membership", href: "/membership" } as Cta,
  },
};

export const scAbout: AboutContent = {
  kicker: "About Strength Club",
  signature: "The Philosophy",
  headlineLead: "Structured strength,",
  headlineAccent: "coached.",
  paragraphs: [
    "Strength Club is not an open gym. It's structured programming delivered through workout cards, with coaches on the floor to guide your training every step of the way.",
    "Every member begins with an assessment so your programming starts at the right level from day one — whether you're new to resistance training or have years under the bar.",
    "Train with intent. Respect the space. Build strength that lasts. Simple standards, better training.",
  ],
  cta: {
    label: "Strength Club",
    headline: "Build your foundation.",
    primary: { label: "Enter Strength Club", href: "/sc" } as Cta,
    ghost: { label: "Request Membership", href: "/membership" } as Cta,
  },
};

export const erAbout: AboutContent = {
  kicker: "About Recovery",
  signature: "The Art of Healing",
  headlineLead: "Recovery is",
  headlineAccent: "training.",
  paragraphs: [
    "Essential Recovery is built on contrast therapy — moving between infrared heat and cold immersion. Two extremes, one purpose: support physical recovery, improve circulation, and build mental resilience through controlled exposure to stress.",
    "Heat stimulates adaptation. Cold brings the body back to baseline. Together, contrast therapy supports muscle recovery, reduces inflammation, and helps regulate stress and sleep.",
    "What changes when you learn to stay calm in the extremes?",
  ],
  cta: {
    label: "Essential Recovery",
    headline: "Where recovery hits different.",
    primary: { label: "Enter Recovery", href: "/er" } as Cta,
    ghost: { label: "Request Membership", href: "/membership" } as Cta,
  },
};

export const amenitiesAbout: AboutContent = {
  kicker: "About Amenities",
  signature: "Premium Facilities",
  headlineLead: "Built into every",
  headlineAccent: "detail.",
  paragraphs: [
    "Everything you need is built into the space — modern locker rooms, private changing areas, showers, towel service, parking, and complete on-site security.",
    "Clean, functional spaces designed around your daily routine, so you can arrive easy, train without friction, and get back to your day.",
  ],
  cta: {
    label: "Amenities",
    headline: "Experience it yourself.",
    primary: { label: "View Amenities", href: "/amenities" } as Cta,
    ghost: { label: "Request Membership", href: "/membership" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* Strength Club hub                                                   */
/* ------------------------------------------------------------------ */

export const sc = {
  kicker: "Strength Club",
  coords: "The Floor",
  headlineLead: "Train with",
  headlineAccent: "intent.",
  signature: "Where structure meets serious strength.",
  facility: {
    label: "Facility & Equipment",
    paragraphs: [
      "Our Strength Club is equipped with state-of-the-art power racks, custom-calibrated plates, and specialized machines designed to push your limits.",
      "Whether you are a competitive lifter or just starting to build your foundation, this space provides the tools and environment needed for serious training.",
    ],
    slides: ["The Floor", "Power Racks", "Free Weights", "Machines"],
  },
  cta: {
    label: "Strength Club",
    headline: "Structured strength, coached on the floor.",
    primary: { label: "Membership Enquiry", href: "/enquiry" } as Cta,
    ghost: { label: "About Strength Club", href: "/sc/about" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* Amenities                                                           */
/* ------------------------------------------------------------------ */

export type AmenityItem = { index: string; name: string; blurb: string };

export const amenities = {
  kicker: "Amenities",
  coords: "Built into every detail",
  headlineLead: "Everything you",
  headlineAccent: "need.",
  intro: "Everything you need, built into every detail.",
  items: [
    {
      index: "01",
      name: "Modern Locker Rooms",
      blurb: "Clean, functional spaces built for your daily routine.",
    },
    {
      index: "02",
      name: "Private Changing Areas",
      blurb: "Privacy and comfort, built into every detail.",
    },
    {
      index: "03",
      name: "Showers",
      blurb: "Refresh, reset, and get back to your day.",
    },
    {
      index: "04",
      name: "Towel Service",
      blurb: "Fresh towels, always ready when you are.",
    },
    {
      index: "05",
      name: "Parking",
      blurb: "Arrive easy. Leave easy. Train without friction.",
    },
    {
      index: "06",
      name: "Security",
      blurb: "CCTV monitoring with complete on-site security.",
    },
  ] satisfies AmenityItem[],
  cta: {
    label: "Experience It Yourself",
    headline: "Everything you need, built in.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "View Memberships", href: "/membership" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* Trainings — offerings (programs + others)                          */
/* ------------------------------------------------------------------ */

export const trainOfferings = {
  kicker: "Trainings",
  coords: "Coaching with intent",
  headlineLead: "Train with",
  headlineAccent: "purpose.",
  intro:
    "Personalized coaching built around your goals — from your first step to elite performance.",
  programs: [
    {
      index: "01",
      name: "STRONG START",
      sub: "1-on-1 · Semi-Private",
      blurb:
        "Feel better, move better, build a stronger, healthier body. This is where you start.",
      href: "/programs/strong-start",
      paras: [
        "If your goal is to feel better, move better, and build a stronger, healthier body — this is where you start.",
        "Strong Start is built for real-life results: fat loss, muscle building, strength, flexibility, mobility, and sustained energy.",
        "It's not about extremes — it's about building a body that works better every day.",
        "Choose focused 1-on-1 coaching for full personalization, or semi-private training for structure with shared energy and accountability.",
        "This is where consistency turns into transformation.",
      ],
    },
    {
      index: "02",
      name: "STRONG PERFORMANCE",
      sub: "Athletes · Hybrid",
      blurb:
        "For those who train for more than fitness — structured development for output and control.",
      href: "/programs/strong-performance",
      paras: [
        "If you train for more than just fitness — this is your lane.",
        "Strong Performance is built for athletes, hybrid racers, competitive individuals, and those who want to move with purpose and efficiency.",
        "Training focuses on movement quality, strength under fatigue, conditioning, and mindset under pressure.",
        "This is not basic fitness — this is structured development for output, performance, and control.",
        "Available in 1-on-1 coaching for precision development or semi-private training for competitive energy and push.",
        "This is where you stop training casually — and start training with intent.",
      ],
    },
  ] satisfies ClassItem[],
  others: [
    {
      index: "03",
      name: "ATHLETIC YOUTH DEVELOPMENT",
      sub: "Ages 8–18",
      blurb:
        "For young athletes building their base — speed, strength, coordination, and movement skills.",
      href: "/others/athletic-youth-development",
      paras: [
        "For young athletes building their base — speed, strength, coordination, and movement skills.",
        "Structured training that develops athletic fundamentals, improves performance, and builds long-term resilience against injury.",
        "A performance-driven space built for athletes and teams across youth, collegiate, and professional levels. We offer dedicated training, team development, and performance-based classes for ages 8–18.",
        "Our promise is simple: a high-quality environment and expert coaching that helps individuals grow as athletes — and as students of life.",
      ],
    },
    {
      index: "04",
      name: "INJURY RETURN TRAINING",
      sub: "Rehab · Reload",
      blurb:
        "A safe path back to training for those returning from injury or pain.",
      href: "/others/injury-return-training",
      paras: [
        "For individuals returning from injury or pain who need a safe path back to training.",
        "Includes movement assessment, progressive strength work, mobility, and controlled loading to restore function, rebuild confidence, and return to full training safely.",
      ],
    },
    {
      index: "05",
      name: "POSTNATAL",
      sub: "Rebuild · Restore",
      blurb:
        "For postnatal women returning to fitness after pregnancy and childbirth.",
      href: "/others/postnatal",
      paras: [
        "For postnatal women returning to fitness after pregnancy and childbirth.",
        "Includes core and pelvic floor reconditioning, mobility, strength rebuilding, and gradual progression to restore stability, energy, and full-body confidence.",
      ],
    },
  ] satisfies ClassItem[],
  cta: {
    label: "Ready to Start?",
    headline: "Stop training casually. Start training with intent.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "Meet the Coaches", href: "/train/coaches" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* Coaches + Testimonials                                              */
/* ------------------------------------------------------------------ */

export type Coach = {
  index: string;
  name: string;
  title: string;
  statement: string;
  excites: string;
};

export const coaches = {
  kicker: "Meet the Team",
  coords: "Humility · Consistency · Growth",
  headlineLead: "Meet the",
  headlineAccent: "team.",
  intro:
    "We build our team around three values: humility, consistency, and a commitment to continuous learning.",
  list: [
    {
      index: "01",
      name: "[ Coach Name ]",
      title: "[ Title / Specialty ]",
      statement:
        "A placeholder for the coach's personal statement, summarizing their philosophy and approach to training.",
      excites:
        "A placeholder describing what drives them as a coach and what they love most about working with clients.",
    },
    {
      index: "02",
      name: "[ Coach Name ]",
      title: "[ Title / Specialty ]",
      statement:
        "A placeholder for the coach's personal statement, summarizing their philosophy and approach to training.",
      excites:
        "A placeholder describing what drives them as a coach and what they love most about working with clients.",
    },
    {
      index: "03",
      name: "[ Coach Name ]",
      title: "[ Title / Specialty ]",
      statement:
        "A placeholder for the coach's personal statement, summarizing their philosophy and approach to training.",
      excites:
        "A placeholder describing what drives them as a coach and what they love most about working with clients.",
    },
  ] satisfies Coach[],
};

export type Testimonial = { index: string; quote: string; name: string };

export const testimonials = {
  kicker: "Client Voices",
  coords: "Trusted by professionals",
  headlineLead: "Client",
  headlineAccent: "voices.",
  intro: "Trusted by professionals, loved by beginners.",
  list: [
    {
      index: "01",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
    {
      index: "02",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
    {
      index: "03",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
    {
      index: "04",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
    {
      index: "05",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
    {
      index: "06",
      quote:
        "A placeholder for an actual client review — their experience, their results, and what they appreciate most about the training.",
      name: "[ Client Name ]",
    },
  ] satisfies Testimonial[],
};

/* ------------------------------------------------------------------ */
/* First Timers                                                        */
/* ------------------------------------------------------------------ */

export type StepCardItem = {
  index: string;
  title: string;
  paras?: string[];
  list?: string[];
};

export const firstTimers = {
  kicker: "First Timers",
  coords: "Your first step starts here",
  headlineLead: "Your first step",
  headlineAccent: "starts here.",
  intro: [
    "Everyone starts somewhere. Whether you're stepping into a RUSH class, training on the Strength Club floor, or experiencing The Recovery Zone for the first time, every journey starts the same way: show up. No matter your experience level, our team is here to help you find your starting point and move forward with confidence.",
    "GRITFIT is built for people who want more from themselves. More strength. More confidence. More capability.",
  ],
  before: {
    label: "Before Your First Visit",
    cards: [
      {
        index: "01",
        title: "Book Your Intro Session",
        paras: [
          "Every first-time member begins with a complimentary assessment. This gives our coaching team the opportunity to understand your goals, training history, movement patterns, and experience level so we can guide you toward the right starting point.",
          "No pressure. No expectations. Just a clear starting line.",
        ],
      },
      {
        index: "02",
        title: "Arrive Early",
        paras: [
          "Please arrive 10–15 minutes before your session. This gives you time to:",
        ],
        list: [
          "Check in at the front desk",
          "Meet your coach",
          "Get familiar with the space",
          "Store your belongings",
          "Prepare for the assessment/session ahead",
        ],
      },
      {
        index: "03",
        title: "What To Expect",
        list: [
          "A complimentary first assessment",
          "A coach who understands your goals",
          "A space built for every experience level",
          "No judgment — just a starting point",
        ],
      },
    ] satisfies StepCardItem[],
  },
  experience: {
    label: "Your First Experience",
    cards: [
      {
        index: "01",
        title: "Your First RUSH Class",
        paras: [
          "New to group training? Start with a complimentary assessment so we can understand your goals, experience, and help you choose the right class. Arrive 10–15 minutes early, meet your coach, and get familiar with the space before the session begins.",
          "Train at your level. Learn the movements. Focus on effort. Progress comes later.",
        ],
      },
      {
        index: "02",
        title: "Your First Strength Club Visit",
        paras: [
          "The Strength Club is not an open gym. Every member begins with an assessment before enrolment. From there, you'll follow structured programming through workout cards, with coaches available on the floor to guide, support, and help you progress.",
          "Whether you're new to resistance training or have years of experience, you'll always know what to do when you walk in. Train with intent. Respect the space. Return equipment when you're done.",
          "Simple standards. Better training.",
        ],
      },
      {
        index: "03",
        title: "Your First Recovery Session",
        paras: [
          "Recovery is training. For sauna, cold plunge, or contrast therapy sessions, arrive 10 minutes early and bring:",
        ],
        list: [
          "Appropriate swimwear or athletic attire",
          "A towel",
          "Water bottle",
          "Dry clothes for after your session",
        ],
      },
      {
        index: "04",
        title: "Your First Rest Day",
        paras: [
          "Rest is part of the program, not a break from it. Use it to recover, refuel, and prepare for your next session — your progress depends on it as much as your training does.",
        ],
      },
    ] satisfies StepCardItem[],
  },
  bring: {
    label: "What To Bring",
    items: [
      "Water bottle",
      "Towel",
      "Training attire",
      "Athletic shoes are recommended for most sessions, but barefoot training is welcome for appropriate strength exercises and lifting movements.",
      "A willingness to work — we've got the rest.",
    ],
  },
  etiquette: {
    label: "Club Etiquette",
    intro: "Help us maintain the standards that make GRITFIT different.",
    items: [
      "Respect coaches, members, and staff",
      "Return equipment after use",
      "Wipe down equipment when finished",
      "Keep phone use to a minimum during training",
      "Be present",
      "Train hard",
      "Support the community around you",
      "Simple standards. High expectations.",
    ],
  },
  next: {
    label: "What Happens Next?",
    text: "One session won't change your life. Consistency will. Your first visit is not a test — it's an introduction to what you're capable of becoming. Show up. Trust the process. Do the work. We'll help with the rest.",
  },
  cta: {
    label: "Ready To Begin?",
    headline: "Show up. We'll help with the rest.",
    primary: { label: "Book Your Intro Session", href: "/book" } as Cta,
    ghost: { label: "View Memberships", href: "/membership" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqItem = { question: string; answer: string };
export type FaqGroup = { title: string; questions: FaqItem[] };

const STILL_UNSURE: FaqItem = {
  question: "Still unsure? Reach out to our team.",
  answer:
    "Send us a message and we'll help you figure out the best way to start. No question is too small.",
};

export const faq = {
  kicker: "FAQ",
  coords: "Questions answered. Clarity gained.",
  headlineLead: "Questions answered,",
  headlineAccent: "clarity gained.",
  intro: "Everything you need to know about training at GRITFIT.",
  general: [
    {
      question: "Do I need to be fit before I start?",
      answer:
        "No. Fitness is built through training, not required before it. Every member starts with an assessment so we can meet you exactly where you are.",
    },
    {
      question: "I'm new. Where do I start?",
      answer:
        "Start with a complimentary assessment. Our coaches will walk you through the space, understand your goals, and help you choose the right class or program to begin with.",
    },
    {
      question: "What happens in the first session?",
      answer:
        "You'll meet your coach, get familiar with the space, and complete a short assessment covering your goals, training history, and movement patterns. No pressure — just a starting point.",
    },
    {
      question: "What if I haven't trained in a long time?",
      answer:
        "That's exactly what the assessment is for. We'll scale every movement to your current level and build from there.",
    },
    {
      question: "Can I try different classes first?",
      answer:
        "Yes. We encourage new members to explore RUSH, Strength Club, and Recovery to find what fits best.",
    },
    STILL_UNSURE,
  ] satisfies FaqItem[],
  groups: [
    {
      title: "RUSH Class FAQ",
      questions: [
        {
          question: "What is RUSH?",
          answer:
            "RUSH is our signature training system at GRITFIT. It combines every training model — strength, hybrid, endurance, skill work, and movement flow — into one structured performance method.",
        },
        {
          question: "Is RUSH suitable for beginners?",
          answer:
            "Yes. Every RUSH class is coached and scalable, so beginners and experienced athletes train side by side at their own level.",
        },
        {
          question: "What should I expect?",
          answer:
            "Expect a structured, coach-led session that blends strength, conditioning, and skill work. Each class has a clear purpose.",
        },
        {
          question: "Will I be able to keep up?",
          answer:
            "Every movement and load can be scaled to your level. RUSH meets you where you are and builds from there.",
        },
        {
          question: "How often should I do RUSH?",
          answer:
            "Most members train RUSH 2–4 times per week, balanced with recovery and rest days.",
        },
        STILL_UNSURE,
      ],
    },
    {
      title: "Personal Training (PT) FAQ",
      questions: [
        {
          question: "How do I know if personal training is right for me?",
          answer:
            "If you want individualized attention, faster progress toward a specific goal, or extra accountability, PT is a great fit.",
        },
        {
          question:
            "What's the difference between 1-on-1 and semi-private training?",
          answer:
            "1-on-1 is fully personalized to you, while semi-private training is shared with one or two other members at a similar level, with the same coaching attention at a lower cost.",
        },
        {
          question: "Do I need to be experienced to start PT?",
          answer:
            "No. PT is built around your current ability and goals, whether you're brand new or highly experienced.",
        },
        {
          question: "Can PT help with fat loss or strength goals?",
          answer:
            "Yes. Your trainer will build a program specific to your goals, whether that's fat loss, strength, performance, or general fitness.",
        },
        {
          question: "How are trainers assigned?",
          answer:
            "Trainers are matched based on your goals, schedule, and training style during your initial assessment.",
        },
        STILL_UNSURE,
      ],
    },
    {
      title: "Strength Club FAQ",
      questions: [
        {
          question: "Is Strength Club an open gym?",
          answer:
            "No. Strength Club is structured programming through workout cards, with coaches on the floor to guide your training.",
        },
        {
          question: "Why do I need an assessment before joining?",
          answer:
            "The assessment lets us understand your experience and goals so your programming starts at the right level from day one.",
        },
        {
          question: "What are workout cards?",
          answer:
            "Workout cards are structured training plans that guide your sessions, so you always know what to do and how to progress.",
        },
        {
          question: "Can beginners join Strength Club?",
          answer:
            "Yes. Every program is built around your starting point, with coaches available to guide technique and progression.",
        },
        {
          question: "Can experienced lifters benefit?",
          answer:
            "Absolutely. Programming progresses over time and coaches are available to fine-tune technique and push intensity.",
        },
        STILL_UNSURE,
      ],
    },
    {
      title: "Essential Recovery FAQ",
      questions: [
        {
          question: "Do I need experience?",
          answer:
            "No experience is needed. Our team will guide you through sauna, cold plunge, and contrast therapy protocols.",
        },
        {
          question: "What should I bring?",
          answer:
            "Bring swimwear or athletic attire, a towel, water bottle, and dry clothes for after your session.",
        },
        {
          question: "How long should I stay in sauna or cold plunge?",
          answer:
            "Recommended times vary by session, but generally 10–20 minutes in the sauna and 1–3 minutes in the cold plunge. Our team will guide your first session.",
        },
        {
          question: "Do I need to do both sauna and cold plunge?",
          answer:
            "No, you can choose either based on your preference and goals, though many members find contrast therapy — alternating between the two — most effective.",
        },
        {
          question: "What are the benefits?",
          answer:
            "Recovery sessions support muscle recovery, reduce inflammation, improve circulation, and help regulate stress and sleep.",
        },
        STILL_UNSURE,
      ],
    },
    {
      title: "About GRITFIT FAQ",
      questions: [
        {
          question: "What makes GRITFIT different?",
          answer:
            "GRITFIT combines structured training, strength programming, and recovery into one integrated system, coached by a team that knows your goals.",
        },
        {
          question: "Can I combine classes, Strength Club, and PT?",
          answer:
            "Yes. Many members combine RUSH classes with Strength Club training and PT sessions, depending on their membership.",
        },
        {
          question: "Do I need a membership before trying?",
          answer:
            "No. Every new member starts with a complimentary assessment and first session before committing to a membership.",
        },
        {
          question: "What if I miss sessions?",
          answer:
            "Life happens. Speak with our team about adjusting your schedule or pausing your membership if needed.",
        },
        {
          question: "Who is GRITFIT for?",
          answer:
            "GRITFIT is for anyone who wants more from themselves — whatever your starting point or experience level.",
        },
        STILL_UNSURE,
      ],
    },
  ] satisfies FaqGroup[],
  cta: {
    label: "Still have questions?",
    headline: "Reach out to our team. We're here to help.",
    primary: { label: "Contact Us", href: "/membership" } as Cta,
  },
};

/* ------------------------------------------------------------------ */
/* Detail pages (programs / others / recovery)                        */
/* ------------------------------------------------------------------ */

export type DetailContent = {
  kicker: string;
  signature: string;
  headlineLead: string;
  headlineAccent: string;
  paragraphs: string[];
  cta: { label: string; headline: string; primary: Cta; ghost?: Cta };
};

const enquiryCta = {
  label: "Ready to Start?",
  headline: "Train with intent.",
  primary: { label: "Enquiry Now", href: "/membership" } as Cta,
};

export const detail: Record<string, DetailContent> = {
  "strong-start": {
    kicker: "Trainings / Programs",
    signature: "Strong Start",
    headlineLead: "Where consistency turns into",
    headlineAccent: "transformation.",
    paragraphs: trainOfferings.programs[0].paras!,
    cta: { ...enquiryCta, ghost: { label: "All Trainings", href: "/train/offerings" } },
  },
  "strong-performance": {
    kicker: "Trainings / Programs",
    signature: "Strong Performance",
    headlineLead: "Train with",
    headlineAccent: "intent.",
    paragraphs: trainOfferings.programs[1].paras!,
    cta: { ...enquiryCta, ghost: { label: "All Trainings", href: "/train/offerings" } },
  },
  "athletic-youth-development": {
    kicker: "Trainings / Others",
    signature: "Athletic Youth Development",
    headlineLead: "Build the",
    headlineAccent: "base.",
    paragraphs: trainOfferings.others[0].paras!,
    cta: { ...enquiryCta, ghost: { label: "All Trainings", href: "/train/offerings" } },
  },
  "injury-return-training": {
    kicker: "Trainings / Others",
    signature: "Injury Return Training",
    headlineLead: "A safe path",
    headlineAccent: "back.",
    paragraphs: trainOfferings.others[1].paras!,
    cta: { ...enquiryCta, ghost: { label: "All Trainings", href: "/train/offerings" } },
  },
  postnatal: {
    kicker: "Trainings / Others",
    signature: "Postnatal",
    headlineLead: "Rebuild and",
    headlineAccent: "restore.",
    paragraphs: trainOfferings.others[2].paras!,
    cta: { ...enquiryCta, ghost: { label: "All Trainings", href: "/train/offerings" } },
  },
  sauna: {
    kicker: "Recovery",
    signature: "Infrared Sauna",
    headlineLead: "Heat. Discipline.",
    headlineAccent: "Adaptation.",
    paragraphs: [
      "Deep, soothing heat to relax muscles, recharge the body, and prepare for what's next.",
      "Controlled thermal stress stimulates heat-shock proteins and adaptation across cardiovascular function, recovery, and mental well-being. You don't avoid discomfort — you work through it.",
      "Recommended: 2–3× per week, 10–15 minutes per session.",
    ],
    cta: {
      label: "Essential Recovery",
      headline: "Heat. Cold. Reset.",
      primary: { label: "Enquiry Now", href: "/membership" } as Cta,
      ghost: { label: "All Recovery", href: "/er" } as Cta,
    },
  },
  "cold-plunge": {
    kicker: "Recovery",
    signature: "Cold Plunge",
    headlineLead: "Cool down with",
    headlineAccent: "purpose.",
    paragraphs: [
      "Deliberate cold exposure to reduce post-workout soreness and bring the body back to baseline after intense training.",
      "Linked with improved stress tolerance, alertness, and sleep quality. Discomfort is expected — shivering is part of the adaptation.",
      "Recommended: 2–3× per week, 2–3 minutes per session.",
    ],
    cta: {
      label: "Essential Recovery",
      headline: "Heat. Cold. Reset.",
      primary: { label: "Enquiry Now", href: "/membership" } as Cta,
      ghost: { label: "All Recovery", href: "/er" } as Cta,
    },
  },
  others: {
    kicker: "Recovery",
    signature: "Massage & More",
    headlineLead: "Recover with",
    headlineAccent: "intention.",
    paragraphs: [
      "An appointment-based massage room designed to support muscle recovery, reduce tension, and help you move and feel better between training sessions.",
      "Available by appointment as part of your recovery practice.",
    ],
    cta: {
      label: "Essential Recovery",
      headline: "Heat. Cold. Reset.",
      primary: { label: "Enquiry Now", href: "/membership" } as Cta,
      ghost: { label: "All Recovery", href: "/er" } as Cta,
    },
  },
};

/* ------------------------------------------------------------------ */
/* Thin routes (book / team / enquiry)                                */
/* ------------------------------------------------------------------ */

export const book: AboutContent = {
  kicker: "Book",
  signature: "Book Your Session",
  headlineLead: "Reserve your",
  headlineAccent: "spot.",
  paragraphs: [
    "Booking opens here soon. In the meantime, reach out to our team to schedule your complimentary intro assessment and first session.",
    "Show up. We'll help with the rest.",
  ],
  cta: {
    label: "Book",
    headline: "Start with a complimentary assessment.",
    primary: { label: "Enquiry Now", href: "/membership" } as Cta,
    ghost: { label: "First Timers", href: "/first-timers" } as Cta,
  },
};

export const team: AboutContent = {
  kicker: "The Team",
  signature: "Built Around You",
  headlineLead: "The people behind the",
  headlineAccent: "work.",
  paragraphs: [
    "Our team is built around three values: humility, consistency, and a commitment to continuous learning.",
    "Meet the coaches who will guide your training and help you find your starting point.",
  ],
  cta: {
    label: "The Team",
    headline: "Coached by a team that knows your goals.",
    primary: { label: "Meet the Coaches", href: "/train/coaches" } as Cta,
    ghost: { label: "Testimonials", href: "/train/testimonials" } as Cta,
  },
};

export const enquiry: AboutContent = {
  kicker: "Enquiry",
  signature: "Membership Enquiry",
  headlineLead: "Let's find your",
  headlineAccent: "starting point.",
  paragraphs: [
    "Every new member starts with a complimentary assessment and first session before committing to a membership.",
    "Send us a message and we'll help you figure out the best way to start. No question is too small. All memberships are purchased at the club.",
  ],
  cta: {
    label: "Enquiry",
    headline: "More strength. More confidence. More capability.",
    primary: { label: "View Memberships", href: "/membership" } as Cta,
    ghost: { label: "First Timers", href: "/first-timers" } as Cta,
  },
};
