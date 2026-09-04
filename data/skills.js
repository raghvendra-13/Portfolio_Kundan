/**
 * Skills & Technical Competencies Data Configuration
 * RAGHVENDRA.OS
 * 
 * Note: Levels are represented honestly as discrete indicators (out of 10)
 * reflecting active learning and practical application, not fake percentages.
 */

export const skillCategories = [
  { id: "all", label: "All Modules", icon: "layers" },
  { id: "frontend", label: "Frontend", icon: "layout" },
  { id: "programming", label: "Programming", icon: "terminal" },
  { id: "systems", label: "Databases & Tools", icon: "database" }
];

export const skillsData = [
  // Frontend
  {
    name: "HTML5",
    category: "frontend",
    level: 7, // ●●●●●●●○○○
    maxLevel: 10,
    status: "Strong Foundation",
    description: "Semantic structure, accessible markup, forms, and modern web standards.",
    tags: ["Semantic Web", "Forms", "Accessibility", "SEO Basics"],
    icon: "code"
  },
  {
    name: "CSS3",
    category: "frontend",
    level: 6, // ●●●●●●○○○○
    maxLevel: 10,
    status: "Proficient",
    description: "Modern CSS layouts (Flexbox, Grid), responsive design, animations, and glassmorphism styling.",
    tags: ["Flexbox", "CSS Grid", "Animations", "Responsive Design"],
    icon: "palette"
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    level: 5, // ●●●●●○○○○○
    maxLevel: 10,
    status: "Active Practice",
    description: "DOM manipulation, asynchronous operations, event handling, ES6+ features, and interactive UI logic.",
    tags: ["ES6 Modules", "DOM API", "Async/Await", "Event Handling"],
    icon: "zap"
  },

  // Programming
  {
    name: "Python",
    category: "programming",
    level: 6, // ●●●●●●○○○○
    maxLevel: 10,
    status: "Active Learning",
    description: "Core data structures, object-oriented concepts, scripting, algorithm design, and security heuristics.",
    tags: ["Data Structures", "OOP", "Algorithm Practice", "Scripting"],
    icon: "cpu"
  },
  {
    name: "Java",
    category: "programming",
    level: 5, // ●●●●●○○○○○
    maxLevel: 10,
    status: "Foundational",
    description: "Object-oriented programming (OOP), classes, inheritance, polymorphism, and core Java libraries.",
    tags: ["OOP Concepts", "Classes & Methods", "Problem Solving", "BCA Curriculum"],
    icon: "coffee"
  },

  // Databases, Tools & Systems
  {
    name: "Databases",
    category: "systems",
    level: 6, // ●●●●●●○○○○
    maxLevel: 10,
    status: "Core Knowledge",
    description: "Relational database concepts, SQL queries, table schemas, normalization, and data persistence.",
    tags: ["SQL", "Relational Models", "Schema Design", "Queries"],
    icon: "database"
  },
  {
    name: "Git & GitHub",
    category: "systems",
    level: 7, // ●●●●●●●○○○
    maxLevel: 10,
    status: "Proficient",
    description: "Version control workflows, branching, commits, repository management, and open-source contribution.",
    tags: ["Version Control", "Branching", "Collaboration", "CLI Workflows"],
    icon: "git-branch"
  },
  {
    name: "REST APIs & Web Services",
    category: "systems",
    level: 5, // ●●●●●○○○○○
    maxLevel: 10,
    status: "Integrating",
    description: "Fetching remote data, handling JSON responses, HTTP request methods, and third-party integrations.",
    tags: ["Fetch API", "JSON", "HTTP Protocols", "Async Workflows"],
    icon: "network"
  }
];

// Helper to generate visual dot representation string
export function getSkillDots(level, maxLevel = 10) {
  const filled = "●".repeat(level);
  const empty = "○".repeat(Math.max(0, maxLevel - level));
  return `${filled}${empty}`;
}
