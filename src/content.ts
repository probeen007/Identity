// All portfolio copy lives here. Edit this file to update the site.

export const profile = {
  name: "Prabin Bhattarai",
  role: "Full Stack Developer",
  location: "Kathmandu, Nepal",
  email: "pro.victus07@gmail.com",
  portrait: "/portrait.webp",
  headline: "I build production software, from database to interface.",
  intro:
    "Full stack developer and software engineer shipping web apps, mobile apps, APIs and SaaS products used by thousands. React, Next.js, Node.js, TypeScript, PostgreSQL, React Native and AI agents.",
  availability: "Open to roles and projects",
  resume: "/Prabin-Bhattarai-Resume.pdf",
  bio: "Prabin Bhattarai is a full stack developer based in Kathmandu, Nepal. Prabin currently engineers the Swostha digital health platform at AccessWorld Tech, previously led development of the School Management Cloud at Note Swift, and co-founded Mero Link. Core expertise spans React, Next.js, Node.js, TypeScript, PostgreSQL, React Native and AI-assisted development with Claude Code.",
  links: {
    github: "https://github.com/probeen007",
    linkedin: "https://www.linkedin.com/in/prabin-bhattarai-78127b257/",
  },
};

export type Project = {
  slug: string;
  name: string;
  org?: string;
  orgLogo?: string;
  period: string;
  summary: string;
  built: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  href?: string;
  hrefLabel?: string;
  challenge: string;
  role: string;
  repo?: string;
  hardest: string;
  outcome: string;
  stats?: { value: number; suffix: string; label: string }[];
};

export const featured: Project[] = [
  {
    slug: "swostha",
    role: "Full stack developer on the platform team. I own features across the database, gateway, BFF and both portals.",
    hardest: "Making sure a doctor, a pharmacist and a patient each see only what they are allowed to, at every one of five layers. I wrote 23 policy-as-code rules that check every request at the gateway, and pharmacy guards that refuse expired stock and flag allergy conflicts before a medicine is dispensed.",
    challenge: "Hospitals, pharmacies, doctors and patients in Nepal needed one secure system instead of disconnected tools.",
    outcome: "Pharmacy, appointments, telemedicine and vaccination now run on one platform, protected by policy-based authorization and automated tests at every layer.",
    name: "Swostha",
    org: "AccessWorld Tech",
    orgLogo: "/logos/accessworld-mark.webp",
    period: "2026 - present",
    summary:
      "An integrated digital health platform for Nepal covering appointments, telemedicine, pharmacy, vaccination and medical records. I ship features through every layer: PostgreSQL schema, Fastify services, a policy-secured API gateway, BFFs and two Next.js portals in English and Nepali.",
    built: [
      "Pharmacy: online storefront and checkout with delivery pricing, stock health and quarantine, expiry-safe batch picking, allergy safety checks and antimicrobial stewardship reporting",
      "Appointments and queues: slot holds with cart checkout and eSewa payments, overbooking and waitlists, staff shift handover and queue override reviews",
      "Telemedicine: LiveKit video consultations with a server-held pre-join room, live doctor presence, versioned consent terms and automatic refunds",
      "Vaccination: adverse event reporting with idempotent writes, cold-chain tracking and digital vaccination certificates",
      "Security: 23 Rego authorization policies compiled to WebAssembly, JWT validation and rate limiting at the gateway",
      "Quality: Vitest and Playwright suites with automated axe accessibility checks",
    ],
    stack: ["TypeScript", "Next.js 16", "React 19", "Fastify", "PostgreSQL", "Prisma", "Redis", "LiveKit", "OPA / Rego", "Playwright"],
    href: "https://swostha.com",
    hrefLabel: "swostha.com",
  },
  {
    slug: "noteswift",
    role: "Full stack engineer. Sole developer of the School Management Cloud and a contributor to the backend, mobile app and six web portals.",
    hardest: "Designing one cloud system for many schools so that no school could ever see another's data, marks or payments. I built tenant isolation into the core and a test suite that tries to cross tenants on every single route, then load-tested the hot paths with k6.",
    challenge: "Schools needed exams, admissions and payments online, and students needed a study app that handles real maths.",
    outcome: "8,000+ students learn on the Note Swift platform I worked on. The School Management Cloud is built and tested end to end, ready for launch.",
    name: "Note Swift",
    org: "Note Swift Pvt. Ltd.",
    orgLogo: "/logos/noteswift-mark.webp",
    period: "2026",
    summary:
      "An EdTech platform serving 8,000+ NEB students with 29K+ app downloads. I contributed across nine repositories, from the backend and the React Native app to portals for students, teachers, schools, parents and admins.",
    stats: [
      { value: 8000, suffix: "+", label: "students" },
      { value: 29, suffix: "K+", label: "app downloads" },
    ],
    built: [
      "Built the School Management Cloud on my own (pre-launch): exams and report cards, admissions with eSewa payments, library, SMS wallet, analytics and public school websites on a multi-tenant core",
      "Hardened it with a cross-tenant security test suite, k6 load tests and strict security headers",
      "React Native mobile app: SikAI study assistant, KaTeX math for tests and mindmaps, QR login to the web app and in-app eSewa checkout",
      "Node.js and Express backend serving the student, teacher, admin and school apps, with Socket.IO for live features",
      "Built the school admin, parents and student web portals from scratch, plus the teacher mindmap editor and passwordless OTP sign-in",
    ],
    stack: ["Next.js", "React Native", "Expo", "Node.js", "Express", "MongoDB", "Socket.IO", "eSewa"],
    image: "/work/noteswift.webp",
    imageAlt: "Note Swift homepage",
    href: "https://noteswift.in",
    hrefLabel: "noteswift.in",
  },
  {
    slug: "merolink",
    role: "Co-founder and sole engineer: product, design, code and operations.",
    repo: "https://github.com/probeen007/Mero-Link",
    hardest: "Letting anyone put links, images and videos on a public page without opening security holes. I audited my own app and fixed it: images fetched without server-side request forgery, video embeds sandboxed, click tracking rate-limited.",
    challenge: "Creators juggle links across many platforms and want one page that feels like theirs.",
    outcome: "A live product I run end to end, hardened after my own security audit.",
    name: "Mero Link",
    org: "Co-founder",
    orgLogo: "/logos/merolink-mark.webp",
    period: "2024 - present",
    summary:
      "A link-in-bio platform I co-founded and run, giving creators and small businesses one page for every profile, shop and service.",
    built: [
      "Own product, design and engineering end to end, on Next.js 15, React 19, NextAuth and MongoDB",
      "Built the page editor, themes, QR share cards, click analytics and custom domains",
      "Ran a security audit and fixed it: SSRF-safe image fetching, rate-limited click tracking and sandboxed video embeds",
    ],
    stack: ["Next.js", "React", "NextAuth", "MongoDB", "Tailwind CSS"],
    image: "/work/merolink.webp",
    imageAlt: "Mero Link landing page",
    href: "https://mero-link.vercel.app",
    hrefLabel: "mero-link.vercel.app",
  },
];

// What hiring managers actually check, each answered with evidence from real work.
export const checklist = [
  {
    q: "Can Prabin own a feature from database to interface?",
    a: "Yes, and does it routinely.",
    evidence: [
      "Built Swostha's patient complaints module end to end: schema, gateway policy, BFF relays, the admin inbox and the patient forms",
      "Built Note Swift's School Management Cloud single-handedly, backend and frontend",
    ],
    link: "#work",
  },
  {
    q: "Can Prabin handle complex, high-stakes domains?",
    a: "Healthcare, where mistakes reach patients.",
    evidence: [
      "Pharmacy checks that refuse expired stock and flag allergy conflicts before dispensing",
      "Versioned teleconsultation consent, automatic refunds and adverse-event reporting for vaccines",
    ],
    link: "#work",
  },
  {
    q: "Does Prabin take security seriously?",
    a: "Security is designed in, then tested.",
    evidence: [
      "23 policy-as-code authorization rules checking every request at the gateway",
      "A test suite that tries to break tenant isolation on every route, and a self-run security audit on Mero Link",
    ],
    link: "#work",
  },
  {
    q: "Does the work come with tests?",
    a: "Tests are part of done, not an extra.",
    evidence: [
      "Vitest unit and contract tests, Playwright end-to-end runs with automated accessibility checks",
      "k6 load tests on the busiest school-management routes",
    ],
    link: "#work",
  },
  {
    q: "Can Prabin work across web and mobile?",
    a: "Next.js portals and a React Native app in production.",
    evidence: [
      "Two Next.js 16 portals in English and Nepali at Swostha",
      "Features in Note Swift's React Native app, downloaded 29K+ times",
    ],
    link: "#work",
  },
  {
    q: "Will Prabin fit our stack?",
    a: "Probably already does.",
    evidence: [
      "TypeScript, JavaScript, React, Next.js, Node.js, Fastify, Express, PostgreSQL, Prisma, MongoDB (MERN stack), Redis, Docker, React Native",
      "AI agent workflows with Claude Code: parallel agents, review steps and automated checks before anything ships",
    ],
    link: "#skills",
  },
];

export const services = [
  {
    title: "Full stack product delivery",
    pitch: "I take a feature from database schema to polished interface and ship it, without handing work between five people.",
    proof: "Built Swostha's patient complaints module across the database, gateway, BFF and both portals.",
  },
  {
    title: "Secure APIs and backends",
    pitch: "Gateways, policy-based authorization, multi-tenant isolation and payments designed so data stays where it belongs.",
    proof: "Wrote 23 Rego authorization policies and a cross-tenant security test suite.",
  },
  {
    title: "Web and mobile apps",
    pitch: "Fast Next.js web apps and React Native mobile apps that people use every day.",
    proof: "Shipped features in Note Swift's student app, downloaded 29K+ times.",
  },
  {
    title: "Quality you can measure",
    pitch: "Automated tests, accessibility and performance built in from the start, not added at the end.",
    proof: "Vitest and Playwright suites with accessibility checks on Swostha. This site scores 100 for accessibility and SEO.",
  },
];

export const process = [
  { verb: "Understand", text: "Learn the users, the constraints and what success looks like before writing code." },
  { verb: "Model the data", text: "Design the schema and permissions first, because everything else rests on them." },
  { verb: "Build in slices", text: "Ship thin, working features end to end, so progress is visible every week." },
  { verb: "Test and ship", text: "Cover it with automated tests, check accessibility and performance, then release." },
];

export type SideProject = { name: string; problem: string; solution: string; who: string; stack: string; href?: string };

// Only projects that solve a real problem for real users.
export const more: SideProject[] = [
  {
    name: "MITRA Learning Solutions",
    who: "Client project",
    problem: "An education company sold physical learning kits, but the guides, videos and projects behind them were easy to share and hard to manage.",
    solution: "A site where every kit unlocks with a one-time code, plus an admin dashboard for codes, resources and quote orders, tested against abuse.",
    stack: "Next.js, Drizzle, Neon Postgres, Cloudflare R2",
  },
  {
    name: "Mailuto",
    who: "Live, payment reminder app",
    problem: "Small businesses write the same rent, renewal and fee reminders by hand every month, and some get forgotten.",
    solution: "Automatic reminder emails with a drag and drop editor, customer import from Excel, a date for each person and a history of every email sent.",
    stack: "Next.js, TypeScript, MongoDB, Resend",
    href: "https://www.mailutoo.com",
  },
  {
    name: "DriveSync",
    who: "Garage management",
    problem: "Small garages run bookings, job cards and invoices on paper, so jobs get lost and customers are never reminded.",
    solution: "One system for bookings, vehicle check-in, quotations, PDF invoices and automatic service reminders.",
    stack: "MERN, Puppeteer, node-cron",
    href: "https://goms-software.vercel.app",
  },
  {
    name: "Driver Drowsiness Detection",
    who: "Road safety",
    problem: "Tired drivers cause crashes, and most vehicles have nothing to warn them in time.",
    solution: "Real-time computer vision that watches the driver's face for signs of fatigue and escalates alerts in stages.",
    stack: "Python, OpenCV",
    href: "https://github.com/probeen007/Advance-Drowsiness-Detection-system",
  },
  {
    name: "PII Encryption Middleware",
    who: "Health data privacy",
    problem: "Patient identifiers stored in plain text expose hospitals to breaches and break privacy rules.",
    solution: "Field-level encryption driven by a PII registry, so sensitive columns are encrypted at rest and decrypted only in middleware.",
    stack: "Node.js, SQL",
    href: "https://github.com/probeen007/Db-encryption-middleware",
  },
  {
    name: "Nep Stay",
    who: "Student housing",
    problem: "Students moving to Kathmandu struggle to find and compare hostels, relying on word of mouth.",
    solution: "A hostel directory with search, filters, maps and direct owner contact, plus an admin dashboard with popularity tracking.",
    stack: "MERN, JWT",
    href: "https://nep-stay.vercel.app",
  },
];

export type Role = {
  company: string;
  logo?: string;
  title: string;
  period: string;
  place: string;
  note: string;
  wins: string[];
};

export const experience: Role[] = [
  {
    company: "AccessWorld Tech Pvt Ltd",
    logo: "/logos/accessworld-mark.webp",
    title: "Junior Full Stack Developer",
    period: "Aug 2026 - present",
    place: "Kathmandu, on-site",
    note: "Building pharmacy, appointments, telemedicine and vaccination modules for the Swostha digital health platform, from database to UI.",
    wins: [
      "Delivered the patient complaints module end to end, from schema to both portals",
      "Wrote 23 Rego authorization policies enforced at the API gateway",
      "Built LiveKit video consultations with a pre-join room, consent terms and automatic refunds",
    ],
  },
  {
    company: "Note Swift Pvt. Ltd.",
    logo: "/logos/noteswift-mark.webp",
    title: "Full Stack Engineer",
    period: "Mar 2026 - Aug 2026",
    place: "Remote, part-time",
    note: "Built the School Management Cloud solo and contributed across nine apps, including the React Native student app.",
    wins: [
      "Built exams, report cards, admissions with eSewa payments, library and analytics for the School Management Cloud (pre-launch)",
      "Hardened multi-tenant security with a cross-tenant test suite and k6 load tests",
      "Built the SikAI study assistant and LaTeX math rendering in the React Native app",
    ],
  },
  {
    company: "Mero Link",
    logo: "/logos/merolink-mark.webp",
    title: "Co-founder",
    period: "2024 - present",
    place: "Nepal",
    note: "Leading product and engineering for a link-in-bio platform.",
    wins: ["Built the editor, themes, analytics and custom domains on Next.js 15", "Ran and fixed a security audit: SSRF, embeds and rate limiting"],
  },
];

export const robotics = {
  title: "Medical delivery drone",
  role: "Robotics Research Intern",
  org: "New Horizon School",
  period: "Mar 2023 - Jun 2024",
  place: "Lumbini",
  exhibited: "Showcased at the FETE National Exhibition",
  summary: "Led the research and build of a drone that carries medical supplies to remote parts of Nepal, where roads are slow or missing.",
  points: [
    "Built the drone from scratch, from frame and electronics to final assembly",
    "Programmed autonomous navigation, payload release and real-time monitoring",
    "Used Python and OpenCV for onboard vision, alongside embedded flight hardware",
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Expo"] },
  { group: "Backend", items: ["Node.js", "Fastify", "Express", "REST APIs", "BFF architecture", "Socket.IO"] },
  { group: "Data and infra", items: ["PostgreSQL", "Prisma", "MongoDB", "Redis", "Docker"] },
  { group: "AI and ML", items: ["Claude Code", "AI agent orchestration", "Agent harness engineering", "LLM integrations", "Python", "OpenCV", "Supervised learning"] },
  { group: "Engineering", items: ["Vitest, Playwright, k6", "OPA / Rego policies", "WebRTC (LiveKit)", "i18n (English, Nepali)", "Payments (eSewa, Stripe)"] },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "King's College, Kathmandu",
  partner: "Affiliated with Westcliff University, USA",
  status: "In progress",
};

export const credentials = [
  { title: "Supervised Machine Learning", by: "DeepLearning.AI", year: "2026", href: "" },
  { title: "Hard Parts of AI: Neural Networks", by: "Frontend Masters", year: "2025", href: "https://static.frontendmasters.com/ud/c/ac7f75ba70/ASgTLkgjgF/hard-parts-ai.pdf" },
  { title: "Full Stack for Front-End Engineers", by: "Frontend Masters", year: "2024", href: "https://static.frontendmasters.com/ud/c/ac7f75ba70/pApqiQbIWA/fullstack-v3.pdf" },
  { title: "CS50x: Introduction to Computer Science", by: "Harvard University", year: "2024", href: "https://certificates.cs50.io/b1823c88-0c96-47e8-aded-ea23c1bb5318.pdf?size=letter" },
];

// A game I built, playable on this page. The build lives in public/play/slagsling.
export const game = {
  name: "Slagsling",
  summary: "Slagsling is a browser game I built. You fly a salvage ship and swing a wrecking ball on a chain to smash drones. There are five sectors, with a boss at the end of each.",
  controls: "Mouse or WASD to fly, click or Space to throw, P to pause. Best on a computer.",
  stack: "TypeScript, Phaser 3, Vite, Claude Code",
  src: "/play/slagsling/index.html",
  poster: "/work/slagsling.webp",
  clip: "/work/slagsling.mp4",
};
