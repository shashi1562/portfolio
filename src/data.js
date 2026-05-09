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
  projects: [
    {
      id: "dscool",
      title: "Dscool",
      summary:
        "A full-cycle driving school platform — students track their training, instructors manage sessions, and admins oversee everything from one dashboard. Interaction triggered straight from the browser made it stand out.",
      role: "Frontend Dev",
      workedIn: "SEET",
      tech: ["Vue.js", "Bootstrap", "Ionic", "REST APIs"],
      metric: "Driving School",
      metricLabel: "students + instructors",
      mark: "DS",
      tone: ["#42d392", "#5cd9ff"],
      feature: true,
      bullets: [
        "Built responsive admin panel with Vue.js + Bootstrap",
        "Integrated Ionic to trigger voice calls from browser to students",
        "Modules for schedules, training routes, and performance feedback",
        "Admin dashboard for instructor assignment and progress review",
      ],
    },
    {
      id: "heal",
      title: "Heal Expert",
      summary:
        "A hospital appointment booking system that brings patients, doctors, and schedules together in one clean interface. Built with a strong focus on reusability and seamless API integration.",
      role: "Frontend Dev",
      workedIn: "SEET",
      tech: ["Vue.js", "Vuetify", "REST APIs"],
      metric: "Healthcare",
      metricLabel: "appointment booking",
      mark: "HX",
      tone: ["#8b6cff", "#f158d3"],
      bullets: [
        "Developed and maintained responsive UI using Vue.js and Vuetify",
        "Collaborated with backend team to integrate REST APIs",
        "Built reusable components for dashboards, appointment calendars, and profiles",
      ],
    },
    {
      id: "miles",
      title: "Miles Education",
      summary:
        "An internal admin dashboard for one of India's leading CPA prep platforms. Heavy data, complex tables, and a need for speed — handled with Tabulator and a clean Vuesax UI.",
      role: "Frontend Dev",
      workedIn: "SEET",
      tech: ["Vue.js", "Vuesax", "Tabulator", "REST APIs"],
      metric: "EdTech",
      metricLabel: "admin dashboard",
      mark: "ME",
      tone: ["#ffa15c", "#42d392"],
      bullets: [
        "Developed and maintained dynamic UI components using Vue.js and Vuesax",
        "Contributed to building the internal admin dashboard",
      ],
    },
    {
      id: "naukri-scraper",
      title: "Naukri Scraper",
      summary:
        "A Chrome extension that eliminates manual HR grunt work — scrape candidate profiles off Naukri with one click and get a clean, ready-to-use CSV or Excel file instantly.",
      role: "Developer",
      workedIn: "SEET",
      tech: ["JavaScript", "Chrome Extension API", "DOM", "CSV Export"],
      metric: "Extension",
      metricLabel: "HR recruitment tool",
      mark: "NS",
      tone: ["#ff6b6b", "#ffa15c"],
      bullets: [
        "Built a Chrome extension to scrape candidate profiles from Naukri listings",
        "Parsed and structured candidate data — name, contact, skills, experience",
        "Exported collected records as a downloadable CSV / Excel file",
        "Designed for HR teams to streamline the candidate sourcing workflow",
      ],
    },
    {
      id: "go-with-gbi",
      title: "Go With GBI",
      summary:
        "A travel itinerary booking platform built solo. Pixel-perfect, SEO-optimized. The kind of project that proves you don't always need a team to ship something solid.",
      role: "Solo Dev",
      workedIn: "GB International",
      tech: ["Vue.js", "Bootstrap", "Vue Meta", "AWS", "Figma"],
      metric: "Travel",
      metricLabel: "itinerary booking platform",
      mark: "GBI",
      tone: ["#1a9be6", "#0f5fb4"],
      bullets: [
        "Translated Figma designs into pixel-perfect, fully responsive Vue components",
        "Built and maintained a reusable component library across the platform",
        "Implemented SEO optimization using Vue Meta for dynamic metadata handling",
        "Improved page load performance through asset optimization and best practices",
      ],
    },
  ],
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
