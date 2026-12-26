/**
 * CENTRALIZED PORTFOLIO DATA — YOUR NAME (TEMPLATE DATA)
 * ---------------------------------------------------------------------------
 * Edit this file to customize your personal information, skills, projects,
 * workshops, certificates, and vision.
 */

export type SkillLevel = "Intermediate" | "Beginner" | "Not Started";

export interface SkillItem {
  name: string;
  level: SkillLevel;
  category: "Core & Web" | "Tools & AI" | "Planned Roadmap";
  note: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  teamSize: string;
  status: string;
  description: string;
  contributions: string[];
  honestNote: string;
  githubUrl: string | null;
  githubNote: string;
  liveUrl: string | null;
  liveNote: string;
  screenshotUrl: string | null;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  type: "Workshop" | "Hackathon";
  highlights: string[];
  toolsExposed?: string[];
  linkedinUrl?: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  locationOrPhase: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  type: string;
  category: "Technical" | "Soft skills";
  issuer: string;
  date: string;
  credentialId?: string;
  learned?: string;
  imagePath: string;
  linkedinUrl?: string;
}

export const LAPTOP_PROJECT_LINKS = {
  sampleLinkedin: "",
  sampleGithub: "",
  portfolioLinkedin: "",
  portfolioGithub: "",
};

export interface LaptopProjectEntry {
  id: string;
  label: string;
  title: string;
  shortLine: string;
  description: string;
  contributions?: string[];
  teamNote?: string;
  tags?: string[];
  status?: string;
  linkedinUrl?: string;
}

export interface LaptopActivityEntry {
  id: string;
  label: string;
  title: string;
  shortLine: string;
  details: string;
  highlights?: string[];
  linkedinUrl?: string;
}

export interface LaptopCredentialEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const LAPTOP_SKILLS: string[] = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "Git & GitHub",
  "AI Tools & Prompting",
];

export const LAPTOP_LEARNING_NEXT: string[] = ["C", "C++", "Java", "SQL"];

export const LAPTOP_PROJECTS: LaptopProjectEntry[] = [
  {
    id: "sample-project",
    label: "PROJECT 1",
    title: "Sample Project",
    shortLine: "Short placeholder summary · Prototype",
    description:
      "Placeholder description for your featured project. Explain the problem it solves, how it works, and what you learned while building it.",
    contributions: [
      "Placeholder contribution point 1 (e.g., architecture and UI design)",
      "Placeholder contribution point 2 (e.g., core logic and feature implementation)",
      "Placeholder contribution point 3 (e.g., testing, documentation, and iteration)",
    ],
    tags: ["Web App", "Prototype", "Sample Tag"],
    status: "In progress / Prototype",
    linkedinUrl: "",
  },
];

export const LAPTOP_HACKATHONS: LaptopActivityEntry[] = [];

export const LAPTOP_WORKSHOPS: LaptopActivityEntry[] = [
  {
    id: "sample-workshop",
    label: "WORKSHOP",
    title: "Sample Workshop",
    shortLine: "Hands-on technical workshop · Placeholder details",
    details:
      "Placeholder details for a workshop, bootcamp, or hackathon you attended. Describe the tools you explored and what you built.",
    linkedinUrl: "",
  },
];

/** Add real credentials here when earned; empty list stays hidden. */
export const LAPTOP_CREDENTIALS: LaptopCredentialEntry[] = [];

export const PERSONAL_INFO = {
  fullName: "Your Name",
  displayName: "Your Name",
  roleLine: "Aspiring Software Engineer | AI Enthusiast | Builder",
  tagline: "Your personal tagline goes here.",
  secondaryQuote: "Short secondary quote or motto.",
  hindiQuote: "Your motto goes here.",
  hindiMeaning: "Short subtitle goes here.",
  location: "Your City",
  hometown: "Your Hometown",
  email: "",
  linkedin: "",
  github: "",
  instagram: "",
  /**
   * PHOTOGRAPH PLACEHOLDER:
   * Replace `public/images/my-photo.svg` with your own transparent portrait.
   */
  portraitImage: "/images/my-photo.svg" as string | null,
};

export const ABOUT_ME = {
  headline: "Your Headline Goes Here.",
  paragraphs: [
    "Hi, I am Your Name, a Your Year student pursuing Your Degree at Your College. Originally from Your Hometown, I am currently based in Your City.",
    "This is a short placeholder introduction about your curiosity for technology, programming fundamentals, and building practical web and software projects.",
    "Use this space to share your learning mindset, teamwork experience, and long-term goals as an aspiring developer.",
  ],
  quickFacts: [
    { label: "Current Stage", value: "Your Year" },
    { label: "Based In", value: "Your City" },
    { label: "Hometown", value: "Your Hometown" },
    { label: "Graduation Target", value: "20XX" },
  ],
};

export const EDUCATION = [
  {
    degree: "Your Degree",
    institution: "Your College",
    program: "Your Academy",
    period: "Your Year — Expected Graduation: 20XX",
    hometown: "Your Hometown",
    partnershipNote:
      "Pursuing Your Degree at Your College alongside applied learning programs at Your Academy.",
  },
];

export const SKILLS: SkillItem[] = [
  // Intermediate
  {
    name: "HTML",
    level: "Intermediate",
    category: "Core & Web",
    note: "Semantic structure, accessible markup, and foundational web layouts.",
  },
  {
    name: "CSS",
    level: "Intermediate",
    category: "Core & Web",
    note: "Responsive styling, flexbox/grid layouts, and modern visual design.",
  },
  {
    name: "JavaScript",
    level: "Intermediate",
    category: "Core & Web",
    note: "Interactive DOM behavior, logic building, and core web scripting.",
  },
  {
    name: "Python",
    level: "Intermediate",
    category: "Core & Web",
    note: "Problem solving and core programming fundamentals.",
  },
  // Beginner
  {
    name: "Git & GitHub",
    level: "Beginner",
    category: "Tools & AI",
    note: "Version control basics, repositories, and collaborative workflows.",
  },
  {
    name: "AI Tools & Prompt Engineering",
    level: "Beginner",
    category: "Tools & AI",
    note: "Using AI-assisted workflows to accelerate learning and prototyping.",
  },
  // Not Started (Planned Roadmap)
  { name: "C", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "C++", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "Java", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "React.js", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "Next.js", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "Node.js", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "SQL", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "Supabase", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
  { name: "Figma", level: "Not Started", category: "Planned Roadmap", note: "Planned to explore" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sample-project",
    title: "Sample Project",
    subtitle: "Placeholder Project Subtitle",
    type: "Personal / Team Project",
    teamSize: "4 Members",
    status: "Prototype",
    description:
      "Placeholder description for your featured project. Explain the problem it solves, how it works, and what you learned while building it.",
    contributions: [
      "Placeholder contribution point 1",
      "Placeholder contribution point 2",
      "Placeholder contribution point 3",
    ],
    honestNote: "Sample project entry for portfolio template.",
    githubUrl: null,
    githubNote: "GitHub repository: Placeholder",
    liveUrl: null,
    liveNote: "Live website: Placeholder",
    screenshotUrl: null,
    tags: ["Web App", "Prototype", "Sample Tag"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sample-workshop",
    title: "Sample Workshop",
    organizer: "Your Academy",
    date: "Month 20XX",
    type: "Workshop",
    highlights: [
      "Placeholder highlight 1: explored modern development workflows.",
      "Placeholder highlight 2: collaborated on hands-on exercises.",
    ],
    toolsExposed: ["VS Code", "GitHub", "Vercel"],
    linkedinUrl: "",
  },
];

export const PERSONALITY = {
  strengths: [
    "Creative Thinking",
    "Self-Driven Ambition",
    "Builder Mindset",
    "Willingness to Learn",
  ],
  hobbies: [
    "Exploring New Technologies",
    "Programming",
    "Building Websites and Applications",
    "Creative Designing",
  ],
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "The Beginning · Your Hometown",
    locationOrPhase: "Origin",
    description: "Where your journey started.",
  },
  {
    step: "02",
    title: "The Curiosity",
    locationOrPhase: "First Spark",
    description: "Exploring how websites and applications work.",
  },
  {
    step: "03",
    title: "Your City · 20XX",
    locationOrPhase: "College",
    description: "Studying Your Degree at Your College.",
  },
  {
    step: "04",
    title: "Now",
    locationOrPhase: "Building",
    description: "Learning, building projects, and growing every day.",
  },
];

export const VISION = {
  label: "MY VISION",
  heading: "Your vision heading goes here.",
  line: "A short placeholder sentence describing your long-term engineering and career goals.",
  milestones: [
    {
      id: "now",
      title: "NOW · Learn & Build",
      description: "Placeholder milestone for your current focus.",
    },
    {
      id: "next",
      title: "NEXT · Projects & Internships",
      description: "Placeholder milestone for your upcoming goals.",
    },
    {
      id: "20xx",
      title: "BY 20XX · Engineer & Builder",
      description: "Placeholder milestone for your long-term goal.",
    },
  ],
  openTo: ["Internships", "Hackathons", "Collaborations"],
};

/**
 * CERTIFICATES & CREDENTIALS
 * Replace these sample entries with your own certificates in public/certificates/.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: "sample-certificate-1",
    title: "Sample Certificate 1",
    type: "Course completion",
    category: "Technical",
    issuer: "Your Organisation",
    date: "Month 20XX",
    imagePath: "/certificates/cloud-ml-ai.svg",
    linkedinUrl: "",
  },
  {
    id: "sample-certificate-2",
    title: "Sample Certificate 2",
    type: "Skill certification",
    category: "Technical",
    issuer: "Your Organisation",
    date: "Month 20XX",
    credentialId: "SAMPLE-ID-02",
    imagePath: "/certificates/python-basic.svg",
    linkedinUrl: "",
  },
  {
    id: "sample-certificate-3",
    title: "Sample Certificate 3",
    type: "Participation",
    category: "Technical",
    issuer: "Your Organisation",
    date: "Month 20XX",
    learned: "Placeholder summary of topics covered in this workshop or course.",
    imagePath: "/certificates/git-github-workshop.svg",
    linkedinUrl: "",
  },
  {
    id: "sample-certificate-4",
    title: "Sample Certificate 4",
    type: "Course completion",
    category: "Soft skills",
    issuer: "Your Organisation",
    date: "Month 20XX",
    imagePath: "/certificates/public-speaking.svg",
    linkedinUrl: "",
  },
];
