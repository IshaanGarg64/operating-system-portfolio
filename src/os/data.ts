export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  year: number;
  role: string;
  github?: string;
  live?: string;
  cover: string;
  highlights: string[];
};

const grad = (a: string, b: string) =>
  `linear-gradient(135deg, ${a} 0%, ${b} 100%)`;

export const projects: Project[] = [
  {
    id: "northwind",
    name: "Northwind",
    tagline: "Realtime analytics for indie SaaS",
    description:
      "A self-serve analytics dashboard built for small teams that want real numbers without a data engineer. Streams events through a custom ingestion pipeline, stores in ClickHouse, and serves sub-second queries with materialized views.",
    tags: ["TypeScript", "Next.js", "ClickHouse", "Kafka"],
    year: 2025,
    role: "Founder · Full-stack",
    github: "https://github.com/example/northwind",
    live: "https://northwind.example.com",
    cover: grad("oklch(0.7 0.18 250)", "oklch(0.55 0.22 290)"),
    highlights: [
      "Sub-second queries on 2B+ events",
      "From idea to first paying customer in 11 weeks",
      "Built ingestion to 50k events/sec on a single node",
    ],
  },
  {
    id: "ferro",
    name: "ferro",
    tagline: "A blazingly fast file watcher CLI",
    description:
      "Open-source Rust CLI that watches directories and runs tasks on change. Powers the dev loop for a few thousand engineers — 8.2k stars on GitHub.",
    tags: ["Rust", "Tokio", "CLI"],
    year: 2024,
    role: "Author · Maintainer",
    github: "https://github.com/example/ferro",
    cover: grad("oklch(0.65 0.2 30)", "oklch(0.5 0.22 15)"),
    highlights: ["8.2k GitHub stars", "Used by 3 YC companies", "Sub-10ms reload"],
  },
  {
    id: "lumen",
    name: "Lumen",
    tagline: "Pocket meditation for restless people",
    description:
      "An iOS app that turns 90 seconds of breathing into a habit. SwiftUI, HealthKit, and a tiny on-device ML model that adapts session length to your heart-rate variability.",
    tags: ["Swift", "SwiftUI", "CoreML"],
    year: 2024,
    role: "Solo developer & designer",
    live: "https://apps.apple.com/example/lumen",
    cover: grad("oklch(0.78 0.14 145)", "oklch(0.6 0.18 175)"),
    highlights: ["Featured by Apple in 'New Apps We Love'", "120k downloads"],
  },
  {
    id: "kelvin",
    name: "Kelvin",
    tagline: "Tiny on-device LLM playground",
    description:
      "A web playground that runs a 1.3B-parameter language model entirely in the browser via WebGPU. Zero servers, zero cost — your tokens never leave the tab.",
    tags: ["WebGPU", "WASM", "React"],
    year: 2025,
    role: "Engineer",
    github: "https://github.com/example/kelvin",
    live: "https://kelvin.example.com",
    cover: grad("oklch(0.7 0.18 320)", "oklch(0.5 0.2 270)"),
    highlights: ["35 tok/s on a MacBook Air", "No backend, ever"],
  },
  {
    id: "atlas",
    name: "Atlas DS",
    tagline: "Design system for a fintech",
    description:
      "Led the design and engineering of a 120-component system used across 9 product teams. Cut time-to-ship for new screens by 60%.",
    tags: ["Design Systems", "React", "Figma", "Storybook"],
    year: 2023,
    role: "Tech lead",
    cover: grad("oklch(0.78 0.13 85)", "oklch(0.65 0.18 50)"),
    highlights: ["120 components", "9 teams onboarded", "60% faster shipping"],
  },
  {
    id: "kepler",
    name: "Kepler",
    tagline: "A puzzle game about gravity",
    description:
      "A weekend project that turned into a 4-month obsession. Slingshot a tiny astronaut through hand-drawn solar systems. Built in Godot, ~30k plays.",
    tags: ["Godot", "GDScript", "Game Design"],
    year: 2023,
    role: "Solo",
    live: "https://kepler.example.com",
    cover: grad("oklch(0.4 0.2 280)", "oklch(0.25 0.18 250)"),
    highlights: ["~30k plays", "Featured on itch.io frontpage"],
  },
];

export const notes = [
  {
    id: "shipping-fast",
    title: "How I ship in a weekend",
    date: "2025-09-12",
    body:
      "The hardest part isn't writing code — it's deciding what NOT to build. My weekend rule: pick one core verb (track, send, find), build the smallest demo that does it, then show it to one person on Sunday night. If they don't ask a follow-up question, I shelve it.",
  },
  {
    id: "rust-for-tools",
    title: "Why I reach for Rust for CLIs",
    date: "2025-06-04",
    body:
      "It's not the speed — it's the single binary. No runtime to install, no version drift, no 'works on my machine'. You email people a 4MB file and it just runs. That's a superpower for tools that need to be everywhere.",
  },
  {
    id: "interviews",
    title: "Hiring engineers without LeetCode",
    date: "2025-02-20",
    body:
      "We replaced the algorithms round with a 90-minute paired session on a tiny real-world bug in our actual codebase. Acceptance rates went up, false positives went down, and people stopped dreading the loop.",
  },
];

export const wallpapers = [
  {
    id: "sonoma",
    name: "Sonoma",
    css: "radial-gradient(ellipse at 20% 0%, oklch(0.78 0.13 290), transparent 50%), radial-gradient(ellipse at 80% 10%, oklch(0.78 0.13 30), transparent 55%), radial-gradient(ellipse at 50% 100%, oklch(0.7 0.16 250), transparent 60%), linear-gradient(180deg, oklch(0.55 0.16 270), oklch(0.45 0.18 240))",
  },
  {
    id: "ventura",
    name: "Ventura",
    css: "radial-gradient(ellipse at 30% 30%, oklch(0.75 0.18 30), transparent 60%), radial-gradient(ellipse at 70% 70%, oklch(0.55 0.2 350), transparent 60%), linear-gradient(180deg, oklch(0.4 0.18 320), oklch(0.3 0.2 290))",
  },
  {
    id: "monterey",
    name: "Monterey",
    css: "radial-gradient(ellipse at 50% 50%, oklch(0.78 0.13 220), transparent 70%), linear-gradient(180deg, oklch(0.45 0.18 250), oklch(0.25 0.16 280))",
  },
  {
    id: "graphite",
    name: "Graphite",
    css: "radial-gradient(ellipse at 50% 0%, oklch(0.5 0.02 250), transparent 60%), linear-gradient(180deg, oklch(0.25 0.01 250), oklch(0.12 0.01 250))",
  },
];

export const accents = [
  { id: "blue", name: "Blue", color: "oklch(0.62 0.18 255)" },
  { id: "purple", name: "Purple", color: "oklch(0.6 0.22 300)" },
  { id: "pink", name: "Pink", color: "oklch(0.7 0.2 0)" },
  { id: "red", name: "Red", color: "oklch(0.62 0.22 25)" },
  { id: "orange", name: "Orange", color: "oklch(0.7 0.18 55)" },
  { id: "green", name: "Green", color: "oklch(0.65 0.17 150)" },
  { id: "graphite", name: "Graphite", color: "oklch(0.55 0.02 250)" },
];

export const profile = {
  name: "Alex Carter",
  role: "Full-stack engineer",
  location: "San Francisco, CA",
  email: "hello@alexcarter.dev",
  bio: "I build small, fast tools and the occasional ambitious product. Previously infra at a Series B fintech, now mostly on my own things. I like Rust, tiny binaries, and weekend prototypes that escape the lab.",
  avatarInitials: "AC",
  stack: ["TypeScript", "Rust", "React", "Postgres", "Swift", "Python"],
  socials: [
    { label: "GitHub", url: "https://github.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "X / Twitter", url: "https://x.com" },
    { label: "Read.cv", url: "https://read.cv" },
    { label: "Email", url: "mailto:hello@alexcarter.dev" },
  ],
};