export const SITE = {
  name: "NeuralVarsity.ai",
  tagline: "Building Future AI Engineers.",
  description:
    "Master Data Analytics, Data Science, Generative AI & Applied AI through immersive industry-level education.",
  email: "hello@neuralvarsity.ai",
  whatsapp: "+919876543210",
} as const;

export const PROGRAMS = [
  {
    id: "data-analytics",
    title: "Professional Program in Data Analytics with Generative AI",
    duration: "4 Months",
    topics: [
      "Excel",
      "SQL",
      "Power BI",
      "Python",
      "AI Analytics",
      "Prompt Engineering",
    ],
    gradient: "from-blue-600/30 via-cyan-500/10 to-transparent",
  },
  {
    id: "data-science",
    title: "Professional Program in Data Science with Generative AI",
    duration: "5 Months",
    topics: [
      "Python",
      "NumPy",
      "Pandas",
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "GenAI",
    ],
    gradient: "from-indigo-600/30 via-violet-500/10 to-transparent",
  },
  {
    id: "applied-ai",
    title: "Professional Program in Applied AI & Machine Learning (AIML)",
    duration: "6 Months",
    topics: [
      "AI Agents",
      "LLMs",
      "RAG",
      "Vector Databases",
      "AI Automation",
      "AI Deployment",
    ],
    gradient: "from-violet-600/30 via-blue-600/10 to-transparent",
  },
] as const;

export const TRAINING_AREAS = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Applied AI",
  "Machine Learning",
  "AI Automation",
  "Prompt Engineering",
] as const;

export const WHY_CHOOSE = [
  { label: "Students", value: 1000, suffix: "+" },
  { label: "Live AI Projects", value: null, text: "Real-world" },
  { label: "Internship Support", value: null, text: "Included" },
  { label: "Career Guidance", value: null, text: "1:1" },
  { label: "AI-first Curriculum", value: null, text: "Latest" },
] as const;

export const EXPERIENCE_OPTIONS = [
  "Student / No experience",
  "0 – 2 years",
  "3 – 5 years",
  "6 – 10 years",
  "10+ years",
] as const;

export const ROLE_OPTIONS = [
  "Working professional",
  "Fresh graduate",
  "College student",
  "Career switcher",
] as const;
