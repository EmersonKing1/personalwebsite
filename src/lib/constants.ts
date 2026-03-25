export const NAV_ITEMS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const EXPERIENCES = [
  {
    role: "Research Engineer",
    organization: "University of Miami Sylvester Cancer Center — The George Lab",
    location: "Miami, Florida",
    duration: "October 2025 – Present",
    description:
      "Architected and deployed a secure, scalable web platform to standardize operational lab SOPs across international research teams. Built, trained, and deployed an AI agent on 11 internal research documents using Copilot Studio and Azure, enabling real-time procedural guidance for lab workflows.",
    tags: ["Azure", "Copilot Studio", "AI", "Web Platform"],
  },
  {
    role: "Office Assistant",
    organization: "Division of Student Affairs, University of Miami",
    location: "Coral Gables, Florida",
    duration: "August 2025 – Present",
    description:
      "Analyzed inventory and operations data in Excel to surface insights for weekly logistics planning. Managed high-volume scheduling, shipment coordination, and documentation workflows under tight deadlines.",
    tags: ["Excel", "Data Analysis", "Operations"],
  },
  {
    role: "Cybersecurity Bootcamp Member",
    organization: "Assumption University",
    location: "Worcester, Massachusetts",
    duration: "June 2024 – August 2024",
    description:
      "Applied structured analytical problem-solving to identify system vulnerabilities and design mitigation strategies. Built a foundation in system reliability and troubleshooting through applied coursework simulating real-world security scenarios.",
    tags: ["Network Security", "Risk Analysis", "Troubleshooting"],
  },
  {
    role: "Sales Associate / Yard Operations",
    organization: "Weston Nurseries",
    location: "Hopkinton, Massachusetts",
    duration: "March 2025 – August 2025",
    description:
      "Advised 100+ customers daily on product selection while processing orders through point-of-sale systems. Rebuilt an internal inventory database to eliminate stock discrepancies and streamline order fulfillment.",
    tags: ["Database Management", "Customer Service", "Operations"],
  },
] as const;

export const PROJECTS = [
  {
    name: "Teamdle",
    description:
      "A responsive web game similar to Wordle, built from scratch with Object-Oriented Programming principles. Engineered a robust backend to analyze data from 150+ sports teams, serving real-time feedback to a global user base.",
    tech: ["React", "Node.js", "Git", "Vercel"],
    url: "https://teamdle.com",
  },
  {
    name: "The George Lab Platform",
    description:
      "A secure web platform standardizing operational SOPs across international cancer research teams, with an integrated AI agent for real-time procedural guidance.",
    tech: ["Azure", "Copilot Studio", "React", "AI Integration"],
    url: "https://thegeorgelab.vercel.app",
  },
] as const;

export const HONORS = [
  "Presidential Scholar — Full-Tuition Scholarship, University of Miami",
  "Provost's Honor Roll — University of Miami",
  "Kappa Theta Pi — Engineering Fraternity Member",
  "ASME Lunabotics Team — University of Miami",
] as const;

export const SKILLS = {
  languages: ["C++", "Python", "Java", "JavaScript"],
  dataAndAnalysis: ["Excel", "MATLAB", "Tableau", "Power BI", "Statistical Analysis"],
  softwareAndPlatforms: ["React", "Node.js", "Git", "Azure", "Copilot Studio", "Vercel"],
} as const;

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/emersonking1",
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    href: "https://github.com/emersonking1",
    icon: "github" as const,
  },
  {
    label: "Email",
    href: "mailto:emk233@miami.edu",
    icon: "mail" as const,
  },
] as const;

export const CONTACT_CHANNELS = [
  {
    label: "General inquiries",
    value: "emk233 [at] miami [dot] edu",
    href: "mailto:emk233@miami.edu",
  },
  {
    label: "Professional",
    value: "linkedin.com/in/emersonking1",
    href: "https://linkedin.com/in/emersonking1",
  },
  {
    label: "Collaboration",
    value: "github.com/emersonking1",
    href: "https://github.com/emersonking1",
  },
] as const;
