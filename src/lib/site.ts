/**
 * All landing-page copy lives here so the template can be rebranded
 * without touching component code. "Nexolune" is a placeholder brand —
 * replace it with your own product name.
 */
export const site = {
  name: "Nexolune",
  year: 2026,
  tagline: "Work that runs itself",
  description:
    "Nexolune turns the repetitive parts of your team's week into simple automations, so people can focus on the work that actually matters.",

  nav: [
    { label: "Product", href: "#features" },
    { label: "Process", href: "#how" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    kicker: "Automation for busy teams",
    title: ["Let the busywork", "run itself."],
    subtitle:
      "Nexolune watches your tools, follows your rules and handles the follow-ups, hand-offs and reminders nobody has time for.",
    inputPlaceholder: "you@company.com",
    cta: "Get early access",
    proof: "Joined by 12,000+ teams this year",
  },

  // Fictional company names rendered as plain text — no real logos.
  logos: ["Vellora", "Quillmoor", "Tavrenly", "Zentrova", "Orbelle", "Marquell"],

  spotlights: [
    {
      eyebrow: "Automations",
      title: "Write a rule once. Never think about it again.",
      body: "Pick a trigger, add a condition and choose what happens next. No code, no scripts, and no fragile spreadsheets.",
      bullets: ["120+ ready-made recipes", "Runs every few seconds", "Undo any run in one click"],
      visual: "rules",
    },
    {
      eyebrow: "Check-ins",
      title: "Status updates without the status meeting.",
      body: "Nexolune asks each person three quick questions at a time that suits them, then writes a tidy summary for everyone else.",
      bullets: ["Works across time zones", "Flags blockers automatically", "Daily or weekly digests"],
      visual: "checkin",
    },
    {
      eyebrow: "Reports",
      title: "Know where every hour goes.",
      body: "See which work moves fast and which work stalls. Reports update themselves as your team works, with no manual tracking.",
      bullets: ["Workload by person", "Time saved per automation", "Export to CSV or PDF"],
      visual: "report",
    },
  ],

  extras: [
    { title: "Single sign-on", body: "SAML & Google login" },
    { title: "Role permissions", body: "Owners, editors, viewers" },
    { title: "Audit history", body: "Every change recorded" },
    { title: "40+ integrations", body: "Email, chat, storage" },
  ],

  steps: [
    { title: "Connect your tools", body: "Link the apps your team already uses. Most connections take less than a minute." },
    { title: "Choose a recipe", body: "Start from a template or describe the rule you want in plain words." },
    { title: "Watch it work", body: "Nexolune runs in the background and shows a clear log of everything it did." },
  ],

  stats: [
    { value: "6.5h", label: "saved per person, per week" },
    { value: "2.4×", label: "faster hand-offs" },
    { value: "99.98%", label: "uptime over 12 months" },
  ],

  pricing: [
    {
      name: "Solo",
      monthly: 0,
      yearly: 0,
      description: "For trying things out on your own.",
      features: ["1 workspace", "5 active automations", "Daily check-ins", "Community help"],
      cta: "Start for free",
      featured: false,
    },
    {
      name: "Crew",
      monthly: 14,
      yearly: 11,
      description: "For teams that want work to flow on its own.",
      features: ["Unlimited members", "Unlimited automations", "Weekly reports", "All integrations", "Email support"],
      cta: "Try Crew free",
      featured: true,
    },
    {
      name: "Company",
      monthly: 29,
      yearly: 24,
      description: "For organisations with stricter security needs.",
      features: ["Everything in Crew", "Single sign-on", "Audit history", "Custom data retention", "Named account manager"],
      cta: "Contact sales",
      featured: false,
    },
  ],

  // Placeholder testimonials — replace with real quotes from your customers.
  testimonials: [
    {
      quote: "We used to spend Monday mornings chasing updates. Now the summary is waiting in everyone's inbox before we log on.",
      name: "Priya Raman",
      role: "Head of Product, Tavrenly",
    },
    {
      quote: "Our hand-offs between design and engineering finally happen on time, because nobody has to remember them.",
      name: "Marcus Oyelaran",
      role: "Engineering Lead, Zentrova",
    },
    {
      quote: "Set-up took one afternoon. The team adopted it without a single reminder from me.",
      name: "Elena Fischer",
      role: "Operations Manager, Orbelle",
    },
  ],

  faq: [
    { q: "Do I need to know how to code?", a: "Not at all. Every automation is built by picking options from simple menus, or by describing what you want in plain words." },
    { q: "Is there a free plan?", a: "Yes. The Solo plan is free forever and includes five active automations." },
    { q: "How does billing work?", a: "Paid plans are billed per member. Yearly billing saves about 20%, and you can cancel at any time." },
    { q: "Is my data safe?", a: "Data is encrypted in transit and at rest. The Company plan adds single sign-on, audit history and custom retention." },
    { q: "Do you offer discounts?", a: "Non-profits and schools get 50% off any paid plan. Just get in touch with our team." },
  ],

  footer: {
    columns: [
      { title: "Product", links: ["Automations", "Check-ins", "Reports", "Changelog"] },
      { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
      { title: "Help", links: ["Docs", "Recipes", "Status", "Support"] },
    ],
  },
} as const;
