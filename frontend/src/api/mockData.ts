import type {
  ResumeData,
  CareerMatch,
  SkillGap,
  RoadmapWeek,
  InterviewQuestion,
  ResumeScore,
} from "../types";

export const mockResume: ResumeData = {
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  phone: "+1 (555) 123-4567",
  summary:
    "Full-stack developer with 3+ years of experience building web applications. Passionate about clean code, user experience, and sustainable technology solutions.",
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Docker",
    "Git",
    "REST APIs",
    "CSS/Tailwind",
    "AWS",
    "Agile/Scrum",
  ],
  experience: [
    {
      title: "Software Engineer",
      company: "GreenTech Solutions",
      duration: "2022 - Present",
      description:
        "Built and maintained customer-facing dashboards using React and Node.js. Led migration to TypeScript reducing bugs by 40%.",
    },
    {
      title: "Junior Developer",
      company: "WebWorks Agency",
      duration: "2020 - 2022",
      description:
        "Developed responsive web applications for 15+ clients. Implemented CI/CD pipelines and automated testing.",
    },
  ],
  education: [
    {
      degree: "B.S. Computer Science",
      institution: "State University",
      year: "2020",
    },
  ],
};

export const mockCareerMatches: CareerMatch[] = [
  {
    role: "Senior Frontend Engineer",
    match_percentage: 92,
    why_fit:
      "Strong React/TypeScript foundation with proven leadership in frontend migrations. Your dashboard experience aligns perfectly with this role's requirements.",
    matched_skills: ["React", "TypeScript", "CSS/Tailwind", "REST APIs", "Agile/Scrum"],
    missing_skills: ["GraphQL", "Performance Optimization", "Design Systems"],
    avg_salary: "$140,000 - $180,000",
    growth_outlook: "High demand, 25% growth projected",
  },
  {
    role: "Full-Stack Developer",
    match_percentage: 87,
    why_fit:
      "Your end-to-end experience with React and Node.js, plus database knowledge, makes you a strong full-stack candidate ready for complex system design.",
    matched_skills: ["React", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
    missing_skills: ["System Design", "Microservices", "Kubernetes"],
    avg_salary: "$130,000 - $170,000",
    growth_outlook: "Steady demand, 18% growth projected",
  },
  {
    role: "Sustainability Tech Lead",
    match_percentage: 78,
    why_fit:
      "Your GreenTech experience combined with technical skills positions you well for leadership in sustainability-focused tech companies driving environmental impact.",
    matched_skills: ["React", "Node.js", "Python", "AWS", "Docker", "Agile/Scrum"],
    missing_skills: ["Environmental Data Science", "IoT", "Team Leadership"],
    avg_salary: "$150,000 - $190,000",
    growth_outlook: "Emerging field, 35% growth projected",
  },
  {
    role: "DevOps Engineer",
    match_percentage: 71,
    why_fit:
      "Docker and AWS experience gives you a foundation, but you'd need to deepen infrastructure-as-code and monitoring skills for this transition.",
    matched_skills: ["Docker", "AWS", "Git", "Node.js"],
    missing_skills: ["Terraform", "CI/CD Advanced", "Monitoring/Observability", "Linux Admin"],
    avg_salary: "$135,000 - $175,000",
    growth_outlook: "High demand, 22% growth projected",
  },
  {
    role: "Data Engineer",
    match_percentage: 64,
    why_fit:
      "Python and PostgreSQL skills transfer well, but you'd need to learn data pipeline tools and big data frameworks for this career pivot.",
    matched_skills: ["Python", "PostgreSQL", "AWS"],
    missing_skills: ["Spark", "Airflow", "Data Modeling", "ETL Pipelines"],
    avg_salary: "$125,000 - $165,000",
    growth_outlook: "Growing demand, 20% growth projected",
  },
];

export const mockSkillGap: SkillGap = {
  role: "Senior Frontend Engineer",
  has_skills: [
    { name: "React", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 85, category: "Languages" },
    { name: "CSS/Tailwind", level: 88, category: "Styling" },
    { name: "JavaScript", level: 92, category: "Languages" },
    { name: "REST APIs", level: 80, category: "Backend" },
    { name: "Git", level: 85, category: "Tools" },
    { name: "Node.js", level: 75, category: "Backend" },
  ],
  needs_skills: [
    { name: "React", level: 95, category: "Frontend" },
    { name: "TypeScript", level: 90, category: "Languages" },
    { name: "GraphQL", level: 80, category: "Backend" },
    { name: "Performance Optimization", level: 85, category: "Frontend" },
    { name: "Design Systems", level: 75, category: "Frontend" },
    { name: "Testing (Jest/Cypress)", level: 85, category: "Quality" },
    { name: "CI/CD", level: 70, category: "Tools" },
  ],
  gap_skills: [
    { name: "GraphQL", level: 20, category: "Backend" },
    { name: "Performance Optimization", level: 30, category: "Frontend" },
    { name: "Design Systems", level: 15, category: "Frontend" },
    { name: "Testing (Jest/Cypress)", level: 40, category: "Quality" },
    { name: "CI/CD", level: 35, category: "Tools" },
  ],
};

export const mockRoadmap: RoadmapWeek[] = [
  {
    week: 1,
    title: "GraphQL Fundamentals",
    tasks: [
      { id: "1a", title: "Complete GraphQL official tutorial", completed: false, estimated_hours: 4 },
      { id: "1b", title: "Build a simple GraphQL API with Apollo Server", completed: false, estimated_hours: 3 },
      { id: "1c", title: "Learn queries, mutations, and subscriptions", completed: false, estimated_hours: 3 },
    ],
    resources: [
      "https://graphql.org/learn/",
      "https://www.apollographql.com/tutorials/",
      "https://www.youtube.com/watch?v=eD4X54vKXio",
    ],
  },
  {
    week: 2,
    title: "Performance Optimization",
    tasks: [
      { id: "2a", title: "Study React rendering patterns & memoization", completed: false, estimated_hours: 4 },
      { id: "2b", title: "Learn Web Vitals and Lighthouse auditing", completed: false, estimated_hours: 3 },
      { id: "2c", title: "Implement code splitting and lazy loading in a project", completed: false, estimated_hours: 3 },
    ],
    resources: [
      "https://web.dev/performance/",
      "https://react.dev/learn/render-and-commit",
      "https://developer.chrome.com/docs/lighthouse",
    ],
  },
  {
    week: 3,
    title: "Design Systems & Component Libraries",
    tasks: [
      { id: "3a", title: "Study existing design systems (Radix, shadcn/ui)", completed: false, estimated_hours: 3 },
      { id: "3b", title: "Build a component library with Storybook", completed: false, estimated_hours: 5 },
      { id: "3c", title: "Implement accessibility best practices (WCAG 2.1)", completed: false, estimated_hours: 3 },
    ],
    resources: [
      "https://storybook.js.org/tutorials/",
      "https://www.radix-ui.com/",
      "https://www.w3.org/WAI/WCAG21/quickref/",
    ],
  },
  {
    week: 4,
    title: "Testing & CI/CD",
    tasks: [
      { id: "4a", title: "Set up Jest and React Testing Library", completed: false, estimated_hours: 4 },
      { id: "4b", title: "Write E2E tests with Cypress or Playwright", completed: false, estimated_hours: 4 },
      { id: "4c", title: "Configure GitHub Actions for automated testing", completed: false, estimated_hours: 3 },
    ],
    resources: [
      "https://testing-library.com/docs/react-testing-library/intro/",
      "https://www.cypress.io/",
      "https://docs.github.com/en/actions",
    ],
  },
];

export const mockInterviewQuestions: InterviewQuestion[] = [
  {
    id: "q1",
    category: "hr",
    question: "Tell me about a time you led a technical migration at work. What challenges did you face?",
    answer:
      "Focus on the STAR method: describe the Situation (legacy codebase with bugs), Task (migrate to TypeScript), Action (phased approach, team training, type-first development), and Result (40% bug reduction, faster onboarding).",
    tips: [
      "Quantify results with metrics",
      "Show leadership and communication skills",
      "Mention how you handled team resistance",
    ],
    difficulty: "medium",
  },
  {
    id: "q2",
    category: "hr",
    question: "Why are you interested in sustainability-focused technology?",
    answer:
      "Connect your personal values with professional goals. Mention specific projects or companies that inspire you, and how technology can drive measurable environmental impact.",
    tips: [
      "Be authentic and specific",
      "Research the company's sustainability initiatives",
      "Show how your skills can contribute to their mission",
    ],
    difficulty: "easy",
  },
  {
    id: "q3",
    category: "technical",
    question: "Explain the difference between useMemo and useCallback in React. When would you use each?",
    answer:
      "useMemo memoizes a computed value, useCallback memoizes a function reference. Use useMemo for expensive calculations, useCallback when passing callbacks to optimized child components that rely on reference equality.",
    tips: [
      "Provide a concrete code example",
      "Mention when NOT to use them (premature optimization)",
      "Discuss dependency arrays",
    ],
    difficulty: "medium",
  },
  {
    id: "q4",
    category: "technical",
    question: "How would you design a real-time dashboard that displays environmental metrics from IoT sensors?",
    answer:
      "Discuss architecture: WebSocket or SSE for real-time data, time-series database (InfluxDB/TimescaleDB), React with streaming updates, data aggregation at different time scales, and graceful degradation for offline scenarios.",
    tips: [
      "Think about scalability from the start",
      "Monitor data validation and error handling",
      "Discuss caching strategies",
    ],
    difficulty: "hard",
  },
  {
    id: "q5",
    category: "coding",
    question: "Implement a function that debounces another function, limiting its execution to once per specified delay.",
    answer:
      "Use closure to store the timer. Clear existing timer on each call, set new setTimeout. Return the debounced function. Consider adding cancel and flush methods for completeness.",
    tips: [
      "Handle edge cases (immediate invocation option)",
      "Mention TypeScript generics for type safety",
      "Discuss use cases: search input, resize handlers",
    ],
    difficulty: "medium",
  },
  {
    id: "q6",
    category: "coding",
    question: "Given an array of objects representing tasks with priorities, implement a priority queue with O(log n) insert and extract operations.",
    answer:
      "Implement a binary heap. Use an array-based min-heap where parent is at i/2, children at 2i and 2i+1. Implement sift-up for insert and sift-down for extract-min.",
    tips: [
      "Start with the heap property explanation",
      "Write clean, well-typed code",
      "Include time complexity analysis",
    ],
    difficulty: "hard",
  },
];

export const mockResumeScore: ResumeScore = {
  overall: 82,
  ats_score: 76,
  suggestions: [
    "Add more quantifiable achievements (e.g., 'increased performance by 40%')",
    "Include relevant keywords for target roles: GraphQL, System Design, Testing",
    "Add a dedicated 'Projects' section to showcase personal work",
    "Strengthen your summary with specific career goals",
    "Include certifications or continuing education if available",
  ],
  breakdown: {
    formatting: 88,
    keywords: 72,
    experience: 85,
    education: 78,
    skills: 80,
  },
};
