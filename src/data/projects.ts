export type Project = {
  id: string;
  index: string;
  name: string;
  category: "AI PRODUCT" | "AUTOMATION" | "DATA";
  type: string;
  year: string;
  intro: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  href: string;
  mark: string;
};

export const projects: Project[] = [
  {
    id: "qamqor", index: "01", name: "Qamqor AI", category: "AI PRODUCT", type: "AI PRODUCT / CIVIC TECH", year: "2025",
    intro: "Making local problems visible, understandable, and easier to act on.",
    challenge: "Reports about campus issues can become scattered, repetitive, and difficult to prioritise. The challenge was to turn separate signals into a shared, useful picture.",
    solution: "A map-led reporting experience with public submissions, supporting reports, moderation, and AI-assisted categorisation and duplicate discovery.",
    outcome: "An end-to-end product exploration connecting a React interface, API, database, mapping, and model-assisted workflows.",
    stack: ["React", "TypeScript", "Express", "SQLite", "Google GenAI", "Leaflet"],
    href: "https://github.com/timatym1/Qamqor-ai", mark: "Q"
  },
  {
    id: "hr", index: "02", name: "HR Specialist Bot", category: "AUTOMATION", type: "AUTOMATION / TELEGRAM", year: "2025",
    intro: "A recruitment workflow that lives where conversations already happen.",
    challenge: "Candidate intake, vacancy publishing, matching, and interview coordination can involve too many disconnected manual steps.",
    solution: "A Telegram bot that guides candidate onboarding, supports vacancy management, connects candidate profiles to roles, and helps coordinate interviews.",
    outcome: "A modular Python workflow with persistent state, relational storage, scheduled tasks, and admin-facing operations.",
    stack: ["Python", "aiogram", "PostgreSQL", "SQLAlchemy", "Redis", "Docker"],
    href: "https://github.com/timatym1/hr-specialist-bot", mark: "H"
  },
  {
    id: "data", index: "03", name: "Data Analysis Project", category: "DATA", type: "DATA / EXPLORATION", year: "2024",
    intro: "Turning inconsistent raw records into a dataset that can answer better questions.",
    challenge: "Real-world datasets rarely arrive ready for analysis. Missing values, inconsistent formats, and unusual observations can hide the signal.",
    solution: "A Python workflow covering collection, cleaning, type conversion, feature engineering, exploratory analysis, and visualisation.",
    outcome: "A repeatable analysis process that makes data quality decisions visible before drawing conclusions.",
    stack: ["Python", "Pandas", "NumPy", "BeautifulSoup", "Matplotlib", "Seaborn"],
    href: "https://github.com/timatym1/Data-Analysis-MyAnimeList-", mark: "D"
  }
];
