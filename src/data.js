import projects from "./projects.generated.json";

export default {
  person: {
    name: "Shashi Lokini",
    initials: "SL",
    role: "Frontend / Vue.js Developer",
    tagline: "Frontend Developer crafting fast, scalable Vue.js experiences.",
    location: "Hyderabad, IN",
    email: "shashi.lokini@gmail.com",
    phone: "+91-9000428193",
    handle: "@shashi.lokini",
    available: "Open to frontend roles",
  },
  stats: [
    { num: "4+", label: "Years exp", sub: "Vue.js since 2022" },
    { num: "8+", label: "Products built", sub: "Web, Android, Hybrid" },
    { num: "3", label: "Companies", sub: "Startup → Enterprise" },
    { num: "15+", label: "Tools mastered", sub: "Vue, Vuex, Pinia, Ionic…" },
  ],
  about: [
    "Frontend engineer with 4+ years of turning complex Figma designs into responsive and pixel-perfect Vue applications.",
    "I care about the details that matter — reusable components, performance optimization, SEO, and responsiveness across every device.",
  ],
  stack: [
    {
      label: "Frameworks",
      items: [
        "Vue 3",
        "Vue 2",
        "Vuex",
        "Pinia",
        "Composition API",
        "Vue Router",
      ],
    },
    {
      label: "Styling",
      items: ["Tailwind CSS", "SCSS", "Bootstrap", "Vuetify", "Vuesax"],
    },
    {
      label: "Tools",
      items: ["Cypress", "Ionic", "Git", "NPM", "Linux", "Tabulator"],
    },
    {
      label: "Practices",
      items: ["Responsive", "SEO", "Optimization", "REST"],
    },
  ],
  projects,
  experience: [
    {
      year: String(new Date().getFullYear()),
      role: "Frontend Engineer",
      company: "Journeyfront",
      dates: "Jan 2026 – Present",
      scope:
        "Recruitment management platform — job postings, assessments, interview scheduling, scoring systems, and offer management.",
      wins: [
        "Contributing to Vue 3 migration as a developer, converting legacy code and significantly improving application efficiency",
        "Building components for the full hiring lifecycle",
      ],
      tags: ["Vue 3", "Vuex / Pinia", "Migration"],
    },
    {
      year: "2024",
      role: "Frontend Web App Developer",
      company: "GB International",
      dates: "Apr 2024 – Dec 2025",
      scope:
        "Translating complex Figma designs into pixel-perfect, responsive Vue applications. Mobile-first layouts with Bootstrap 4.",
      wins: [
        "Boosted SEO performance via dynamic metadata handling",
        "Delivered pixel-perfect, fully responsive layouts across multiple devices",
      ],
      tags: ["Vue.js", "Bootstrap 4", "SEO", "Figma"],
    },
    {
      year: "2022",
      role: "Software Engineer I",
      company: "Serial Experiments Emerging Technologies",
      dates: "Mar 2022 – Mar 2024",
      scope:
        "Cross-platform app development with Ionic for Android and Web, across healthcare, education, and transport. Cypress for unit testing.",
      wins: [
        "Led frontend development on 5+ client projects",
        "Optimized user workflows and improved app performance across platforms",
      ],
      tags: ["Vue.js", "Ionic", "Cypress"],
    },
  ],
  process: [
    {
      num: "01",
      title: "Discover",
      body: "Understand the user, the constraints, and the existing system before opening Figma.",
    },
    {
      num: "02",
      title: "Break down",
      body: "Decompose the design into a clean component hierarchy with predictable props.",
    },
    {
      num: "03",
      title: "Build",
      body: "Vue 3 + Composition API, Tailwind or SCSS, mobile-first, accessible by default.",
    },
    {
      num: "04",
      title: "Test",
      body: "Cypress for critical paths, manual QA at every breakpoint, Lighthouse for the rest.",
    },
    {
      num: "05",
      title: "Ship",
      body: "Optimize bundle, dynamic meta for SEO, deploy, monitor, iterate.",
    },
  ],
  education: [
    {
      school: "Sree Nidhi Institute of Science and Technology",
      degree: "B.Tech, Information Technology",
      meta: "2017 – 2021 · 65%",
    },
    {
      school: "Narayana Junior College",
      degree: "Intermediate · MPC",
      meta: "2015 – 2017 · 82%",
    },
    {
      school: "Sri Vishwa Bharathi High School",
      degree: "TS Secondary School Certificate",
      meta: "73%",
    },
  ],
  certs: [
    {
      school: "Vue.js – The Complete Guide",
      degree: "incl. Router & Composition API",
      meta: "Mastered Composition API, Vue Router, Vuex",
    },
  ],
  testimonials: [
    {
      quote:
        "Shashi is the kind of frontend engineer every team needs — calm under pressure, sharp with details, and genuinely fast at turning Figma into clean, reusable Vue components. He shipped a big chunk of our Vue 3 migration without drama.",
      name: "Engineering Lead",
      role: "Journeyfront",
      ava: "EL",
    },
    {
      quote:
        "Working alongside Shashi made design hand-offs feel effortless. Pixel-perfect, accessible, responsive on every breakpoint — and he asks the right questions before a single line of code is written.",
      name: "Product Designer",
      role: "GB International",
      ava: "PD",
    },
  ],
};
