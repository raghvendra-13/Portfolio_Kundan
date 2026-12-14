/**
 * Skills & Technical Competencies Data Configuration
 * RAGHVENDRA.OS
 * 
 * Note: Proficiency indicators reflect honest discrete levels (out of 10)
 * based on active coursework, personal builds, and hands-on practice.
 */

export const skillCategories = [
  { id: "all", label: "All Skills", icon: "layers" },
  { id: "programming", label: "Programming", icon: "terminal" },
  { id: "frontend", label: "Frontend", icon: "layout" },
  { id: "other", label: "Databases, Tools & Core", icon: "database" }
];

export const skillsData = [
  // Programming (Python highlighted as primary interest)
  {
    name: "Python",
    category: "programming",
    level: 6,
    maxLevel: 10,
    featured: true,
    featuredLabel: "Primary Interest",
    status: "Active Learning",
    description:
      "Core data structures, scripting, object-oriented design, algorithmic problem solving, and security heuristic pipelines.",
    tags: ["Data Structures", "Algorithms", "Scripting", "Security Heuristics"],
    icon: "python"
  },
  {
    name: "Java",
    category: "programming",
    level: 5,
    maxLevel: 10,
    featured: false,
    status: "Foundational",
    description:
      "Object-oriented programming principles, classes, inheritance, polymorphism, and core Java standard libraries.",
    tags: ["OOP", "Classes & Objects", "Inheritance", "BCA Curriculum"],
    icon: "java"
  },

  // Frontend
  {
    name: "HTML5",
    category: "frontend",
    level: 7,
    maxLevel: 10,
    featured: false,
    status: "Strong Foundation",
    description:
      "Semantic document architecture, accessible landmarks, responsive forms, and SEO-ready web markup.",
    tags: ["Semantic HTML", "Accessibility", "Forms", "SEO Structure"],
    icon: "html"
  },
  {
    name: "CSS3",
    category: "frontend",
    level: 6,
    maxLevel: 10,
    featured: false,
    status: "Proficient",
    description:
      "Modern layout systems with Flexbox & CSS Grid, glassmorphic surfaces, keyframe motion, and responsive design.",
    tags: ["Flexbox", "CSS Grid", "Animations", "Responsive UI"],
    icon: "css"
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    level: 5,
    maxLevel: 10,
    featured: false,
    status: "Active Practice",
    description:
      "DOM manipulation, ES modules, asynchronous fetch workflows, event-driven architecture, and interactive UI logic.",
    tags: ["ES6 Modules", "DOM API", "Async/Await", "Interactive UI"],
    icon: "javascript"
  },

  // Other: Databases, Git, GitHub, Problem Solving
  {
    name: "Databases",
    category: "other",
    level: 6,
    maxLevel: 10,
    featured: false,
    status: "Core Knowledge",
    description:
      "Relational database modeling, SQL queries, schema normalization, and cloud NoSQL persistence concepts.",
    tags: ["SQL", "Relational Schemas", "Normalization", "Data Modeling"],
    icon: "database"
  },
  {
    name: "Git",
    category: "other",
    level: 7,
    maxLevel: 10,
    featured: false,
    status: "Proficient",
    description:
      "Distributed version control workflows, branching strategies, commit hygiene, and CLI repository management.",
    tags: ["Branching", "Commits", "Diff & Merge", "CLI Workflow"],
    icon: "git"
  },
  {
    name: "GitHub",
    category: "other",
    level: 7,
    maxLevel: 10,
    featured: false,
    status: "Proficient",
    description:
      "Remote repository hosting, pull requests, collaborative workflows, issue tracking, and portfolio deployment.",
    tags: ["Repositories", "Pull Requests", "Collaboration", "Open Source"],
    icon: "github"
  },
  {
    name: "Problem Solving",
    category: "other",
    level: 6,
    maxLevel: 10,
    featured: false,
    status: "Continuous Practice",
    description:
      "Decomposing complex real-world problems into structured logic, debugging systematically, and optimizing solutions.",
    tags: ["Algorithmic Thinking", "Debugging", "Logical Analysis", "Optimization"],
    icon: "problem"
  }
];

// Helper to generate visual dot representation string
export function getSkillDots(level, maxLevel = 10) {
  const filled = "●".repeat(level);
  const empty = "○".repeat(Math.max(0, maxLevel - level));
  return `${filled}${empty}`;
}
