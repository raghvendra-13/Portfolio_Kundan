// RAGHVENDRA.OS Unified Bundle for universal file:// and http:// compatibility

(() => {
"use strict";

// --- FILE: data/profile.js ---
/**
 * Profile & Personal Information Data Configuration
 * RAGHVENDRA.OS
 * 
 * Instructions: You can easily update your personal information, links,
 * and status here without touching any HTML or CSS files.
 */

const profileData = {
  name: "Raghvendra Pratap Singh",
  firstName: "Raghvendra",
  shortName: "RAGHVENDRA",
  handle: "raghvendra@dev",
  title: "Student | Frontend Developer | Problem Solver",
  careerGoal: "Aspiring Software Engineer",

  // Hero Copy
  headlineLead: "Turning Ideas Into",
  headlineAccent: "Intelligent Digital Experiences.",
  supportingText:
    "I build modern digital experiences, explore technology, solve problems, and continuously transform ideas into meaningful solutions.",

  // Foundation bio
  bio: "I'm Raghvendra Pratap Singh, a BCA student and aspiring software engineer who enjoys building practical web experiences, exploring Python, solving problems, and continuously improving my engineering fundamentals.",

  // Extended about description
  aboutText:
    "Passionate BCA student and aspiring software developer with a strong foundation in core computer science concepts, object-oriented programming, and modern frontend development. Driven by a deep interest in Python, algorithmic problem-solving, and building practical solutions that make technology useful and accessible.",

  // Developer Status Panel
  currentStatus: [
    { label: "Primary Focus", value: "Python & Frontend", icon: "terminal" },
    { label: "Degree", value: "BCA Student", icon: "book" },
    { label: "Practicing", value: "Problem Solving", icon: "zap" },
    { label: "Career Goal", value: "Software Engineer", icon: "target" }
  ],

  // System HUD telemetry
  systemInfo: {
    osName: "RAGHVENDRA.OS",
    version: "v3.0.0",
    status: "AVAILABLE FOR COLLABORATION",
    role: "STUDENT | FRONTEND DEVELOPER",
    environment: "BCA / CS FOUNDATION",
    uptimeStart: new Date("2024-08-01T00:00:00")
  },

  // Social & Professional Links
  links: {
    github: "https://github.com/raghvendra-13",

    // EDITABLE: Add your LinkedIn profile URL below
    linkedin: "https://linkedin.com/in/YOUR-LINKEDIN-USERNAME",

    // EDITABLE: Add your contact email address below
    email: "raghvendra.dev@example.com",

    // EDITABLE: Set path to your resume PDF file
    resumeUrl: "#resume-placeholder"
  },

  // Core Pillars / Philosophy
  philosophy: [
    {
      title: "Practical Engineering",
      desc: "Building functional, real-world web applications and problem-solving tools rather than stopping at theory.",
      icon: "code"
    },
    {
      title: "Python & Algorithmic Curiosity",
      desc: "Exploring how systems, security heuristics, data structures, and algorithms work under the hood.",
      icon: "compass"
    },
    {
      title: "Continuous Refinement",
      desc: "Iterating through code, debugging edge cases, and adopting cleaner software patterns every day.",
      icon: "refresh"
    },
    {
      title: "Clean Problem Solving",
      desc: "Breaking down complex challenges into modular, readable, and maintainable components.",
      icon: "check"
    }
  ],

  // Experience & Academic Timeline (Genuine milestones only)
  timeline: [
    {
      id: "bca-journey",
      type: "EDUCATION",
      period: "Ongoing • Undergraduate",
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Computer Science & Software Engineering Track",
      description:
        "Building a strong academic foundation in core computer science, object-oriented programming with Java and Python, relational databases, and modern web development.",
      highlights: ["Python & Java", "Databases & SQL", "Frontend Web", "Problem Solving"],
      featured: false
    },
    {
      id: "sih-healthcare",
      type: "HACKATHON INITIATIVE",
      period: "Hackathon & College Build",
      title: "Smart India Hackathon (SIH) — Healthcare Application",
      organization: "Student-Led Healthcare Platform",
      description:
        "Conceptualized and engineered the frontend architecture and interactive user flows for a smart healthcare web application aimed at improving patient service accessibility and appointment workflows.",
      highlights: ["Frontend Architecture", "Accessible UI", "Web APIs", "Team Collaboration"],
      featured: true
    },
    {
      id: "spam-security",
      type: "RESEARCH & BUILD",
      period: "Security Exploration",
      title: "Spam, Call & Threat Detection System",
      organization: "Python & Algorithm Research Project",
      description:
        "Designed heuristic and pattern-matching pipelines in Python to explore detection of spam emails, suspicious calls, and potentially harmful or virus-related digital content.",
      highlights: ["Python", "Heuristic Filtering", "Pattern Matching", "Security Concepts"],
      featured: false
    },
    {
      id: "college-recognition",
      type: "ACHIEVEMENT",
      period: "[Add year]",
      title: "[Add exact achievement here]",
      organization: "College-Level Recognition",
      description:
        "Honored with college-level recognition for technical excellence and dedicated project demonstration.",
      highlights: ["College Level", "Technical Demonstration"],
      isPlaceholder: true,
      featured: false
    }
  ],

  // College-Level Achievement (Preserved for compatibility & direct binding)
  achievement: {
    category: "COLLEGE LEVEL AWARD",
    badge: "RECOGNITION",
    title: "[Add exact achievement here]",
    recognition: "College Level",
    year: "[Add year]",
    description:
      "Honored with a college-level recognition for technical excellence and dedicated project demonstration.",
    isPlaceholder: true
  },

  // Developer Humor & Status Snippets
  humorQuotes: [
    "STATUS: Building something... Probably.",
    "BUGS: They're features until proven otherwise.",
    "COFFEE: Optional. Debugging: Not optional.",
    "git commit -m 'Fixed it for real this time'"
  ],

  // Footer closing statement
  footerQuote: "Crafted with clean code, curiosity, and relentless problem-solving."
};

// --- FILE: data/skills.js ---
/**
 * Skills & Technical Competencies Data Configuration
 * RAGHVENDRA.OS
 * 
 * Note: Proficiency indicators reflect honest discrete levels (out of 10)
 * based on active coursework, personal builds, and hands-on practice.
 */

const skillCategories = [
  { id: "all", label: "All Skills", icon: "layers" },
  { id: "programming", label: "Programming", icon: "terminal" },
  { id: "frontend", label: "Frontend", icon: "layout" },
  { id: "other", label: "Databases, Tools & Core", icon: "database" }
];

const skillsData = [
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
function getSkillDots(level, maxLevel = 10) {
  const filled = "●".repeat(level);
  const empty = "○".repeat(Math.max(0, maxLevel - level));
  return `${filled}${empty}`;
}

// --- FILE: data/projects.js ---
/**
 * Projects Data Configuration
 * RAGHVENDRA.OS
 * 
 * Instructions: Add or edit projects here without touching HTML or rendering logic.
 * Preserve honest status & links (do not set demo URLs until deployed).
 */

const projectsData = [
  {
    id: "sih-healthcare",
    title: "SIH Healthcare Application",
    subtitle: "Smart India Hackathon Healthcare Platform",
    tagline:
      "A smart healthcare web application built for SIH to streamline patient services, appointment workflows, and medical accessibility.",
    category: "Web Application",
    badge: "Smart India Hackathon • College Level",
    featured: true,
    status: "PROTOTYPE / ACADEMIC BUILD",

    description:
      "A comprehensive web application conceptualized for Smart India Hackathon (SIH) focused on healthcare accessibility, streamlined patient services, and digital medical assistance to address real-world workflow bottlenecks.",

    technologies: ["JavaScript", "HTML5", "CSS3", "Web APIs", "Databases"],

    highlights: [
      { label: "Focus", value: "Healthcare Accessibility" },
      { label: "Architecture", value: "Modular Frontend & API Flows" },
      { label: "Scope", value: "Smart India Hackathon Initiative" }
    ],

    modalData: {
      overview:
        "The SIH Healthcare Application is a student-led initiative developed around Smart India Hackathon challenges, aimed at creating an intuitive digital portal for healthcare services—simplifying doctor-patient interactions, appointment coordination, and digital health record workflows.",

      problem:
        "Traditional healthcare access often suffers from fragmented appointment scheduling, manual paper record keeping, and lack of accessible digital guidance for patients in semi-urban and rural regions.",

      solution:
        "Designed a responsive web interface providing centralized access to healthcare resources, structured patient intake and scheduling modules, and clear health service navigation for patients and providers.",

      architecture: [
        "Interactive and accessible UI built with semantic, responsive layouts",
        "Client-side state handling for fast form validation and patient workflows",
        "Structured API integration points for database persistence and scheduling",
        "Modular component structure for maintainability and feature expansion"
      ],

      myRole:
        "Frontend Developer & UI/Logic Architect: Structured the web interface, implemented interactive user flows, and connected frontend views with backend data services.",

      challenges: [
        "Designing an intuitive user experience accessible to users with varying levels of tech literacy",
        "Structuring multi-step patient forms with clear validation and error handling",
        "Maintaining responsive performance across desktop, tablet, and mobile viewports"
      ],

      learnings:
        "Deepened practical skills in JavaScript, DOM manipulation, responsive CSS layouts, and translating real-world healthcare requirements into clean software under hackathon constraints."
    },

    links: {
      github: "https://github.com/raghvendra-13",
      demo: null // Set to live URL only when deployed
    },

    image: "./assets/images/healthcare_preview.jpg",
    visualType: "healthcare"
  },

  {
    id: "spam-security-detection",
    title: "Spam & Security Detection System",
    subtitle: "Email, Call & Threat Pattern Analyzer",
    tagline:
      "A security-focused Python project exploring detection of spam emails, suspicious calls, and virus-related digital threats.",
    category: "Security & Python",
    badge: "Cybersecurity & Algorithms",
    featured: true,
    status: "ALGORITHM EXPLORATION",

    description:
      "A defensive computing project built around Python algorithms and classification heuristics to detect spam emails, fraudulent calls, and virus-related or malicious digital content indicators before they affect users.",

    technologies: ["Python", "Algorithms", "Pattern Matching", "Security Heuristics", "Data Processing"],

    highlights: [
      { label: "Domain", value: "Email, Call & Threat Detection" },
      { label: "Core Stack", value: "Python & Regex Pipelines" },
      { label: "Approach", value: "Heuristic & Rule-Based Filtering" }
    ],

    modalData: {
      overview:
        "This project explores defensive security concepts by analyzing text signatures, metadata indicators, and structural anomalies commonly found in spam emails, fraudulent calls, phishing links, and virus-related payload patterns.",

      problem:
        "The rapid rise in spam emails, scam calls, and disguised malicious attachments requires lightweight, transparent detection logic capable of flagging suspicious signatures early.",

      solution:
        "Implemented multi-layered Python evaluation logic combining keyword frequency scoring, sender/call metadata anomaly checks, and heuristic pattern filtering to flag suspicious content.",

      architecture: [
        "Text normalization, tokenization, and regular expression signature extraction in Python",
        "Heuristic scoring engine evaluating spam indicators, suspicious call patterns, and malicious file/URL traits",
        "Modular analyzer structure separating email body inspection, call metadata evaluation, and threat checks",
        "Extensible pipeline prepared for future machine learning classifier integration"
      ],

      myRole:
        "Developer & Algorithm Researcher: Researched spam and threat patterns, implemented text and signature analysis routines in Python, and tested classification heuristics.",

      challenges: [
        "Handling edge cases where spam mimics legitimate administrative messages",
        "Calibrating scoring thresholds to reduce false positives",
        "Keeping string and pattern-matching evaluation fast on varied inputs"
      ],

      learnings:
        "Strengthened Python programming, regular expressions, algorithmic problem solving, and foundational defensive cybersecurity thinking."
    },

    links: {
      github: "https://github.com/raghvendra-13",
      demo: null
    },

    image: "./assets/images/security_preview.jpg",
    visualType: "security"
  },

  {
    id: "future-in-progress",
    title: "Next Project In Development",
    subtitle: "Active Coding & Architecture Lab",
    tagline:
      "Continuously prototyping new web applications, Python utilities, and full-stack problem-solving experiments.",
    category: "Active Development",
    badge: "College & Personal Lab",
    featured: false,
    status: "IN PROGRESS",

    description:
      "An active engineering workspace for upcoming BCA and independent software projects—exploring full-stack web architectures, relational database design, and practical Python automation.",

    technologies: ["Python", "JavaScript", "Databases", "Git", "REST APIs"],

    highlights: [
      { label: "Status", value: "Active Development" },
      { label: "Focus", value: "Full-Stack & Python Systems" },
      { label: "Target", value: "Open Source / GitHub" }
    ],

    modalData: {
      overview:
        "This slot tracks ongoing coursework builds and independent coding experiments as they evolve into full open-source repositories.",
      problem:
        "Bridging core computer science theory with production-grade full-stack architectures and automated workflows.",
      solution:
        "Iterative prototyping with clean version control, structured database schemas, and modular JavaScript/Python components.",
      architecture: [
        "Modular frontend interfaces paired with structured RESTful API contracts",
        "Normalized relational database design and clean query layers"
      ],
      myRole: "Solo Developer — designing architecture, writing code, and testing edge cases.",
      challenges: [
        "Balancing clean software architecture with rapid prototyping during academic sprints"
      ],
      learnings:
        "Continuous growth in software design, debugging, and end-to-end engineering."
    },

    links: {
      github: "https://github.com/raghvendra-13",
      demo: null
    },

    image: null,
    visualType: "lab"
  }
];

// --- FILE: data/terminalCommands.js ---
/**
 * Terminal Commands & Interactive Shell Handlers
 * RAGHVENDRA.OS Terminal Subsystem
 */



const terminalCommands = {
  help: {
    description: "Display all available commands",
    usage: "help",
    execute: () => {
      return `
<span class="cmd-cyan">RAGHVENDRA.OS Shell — Available Commands:</span>
--------------------------------------------------
<span class="cmd-highlight">about</span>          → About Raghvendra & background
<span class="cmd-highlight">skills</span>         → Technical skills & competency levels
<span class="cmd-highlight">projects</span>       → List of major projects & status
<span class="cmd-highlight">3d</span>             → Engage interactive 3D spatial crystal
<span class="cmd-highlight">status</span>         → Real-time developer & system telemetry
<span class="cmd-highlight">github</span>         → Open Raghvendra's GitHub repository
<span class="cmd-highlight">contact</span>        → Get in touch & connect links
<span class="cmd-highlight">transmit</span>       → Launch packet transmission HUD form
<span class="cmd-highlight">firebase</span>       → View Google Cloud Firebase & Vercel telemetry
<span class="cmd-highlight">cat resume</span>     → View resume configuration / download
<span class="cmd-highlight">sudo hire</span>      → [RESTRICTED] Executive recruiter command
<span class="cmd-highlight">joke</span>           → Get a programmer joke
<span class="cmd-highlight">matrix</span>         → Toggle cyber matrix background effect
<span class="cmd-highlight">reboot</span>         → Replay RAGHVENDRA.OS boot sequence
<span class="cmd-highlight">date</span>           → Show current system date & time
<span class="cmd-highlight">uptime</span>         → Display current session uptime
<span class="cmd-highlight">whoami</span>         → Display current user context
<span class="cmd-highlight">clear</span>          → Clear terminal display buffer

<span class="cmd-dim">Tip: You can use Tab to auto-complete and Up/Down arrows for history.</span>`;
    }
  },

  whoami: {
    description: "Display current user identity",
    usage: "whoami",
    execute: () => {
      return `
<span class="cmd-cyan">USER:</span> Raghvendra Pratap Singh
<span class="cmd-cyan">ROLE:</span> Student | Frontend Developer | Problem Solver
<span class="cmd-cyan">GOAL:</span> Aspiring Software Engineer
<span class="cmd-cyan">LOCATION:</span> India
<span class="cmd-cyan">FOCUS:</span> Python, Frontend Development & Problem Solving`;
    }
  },

  about: {
    description: "About Raghvendra",
    usage: "about",
    execute: () => {
      return `
<span class="cmd-cyan">[ IDENTITY MATRIX ]</span>
${profileData.bio}

<span class="cmd-cyan">[ BACKGROUND ]</span>
${profileData.aboutText}

<span class="cmd-cyan">[ GOAL ]</span>
${profileData.currentStatus.find(s => s.label === "Goal")?.value || "Software Engineer"}`;
    }
  },

  skills: {
    description: "List technical skills with indicators",
    usage: "skills",
    execute: () => {
      let output = `<span class="cmd-cyan">[ TECHNICAL COMPETENCIES ]</span>\n`;
      output += `<span class="cmd-dim">Note: Discrete indicators representing active practice (out of 10):</span>\n\n`;
      
      const pad = (str, len) => (str + " ".repeat(len)).slice(0, len);
      
      skillsData.forEach(skill => {
        const dots = getSkillDots(skill.level, skill.maxLevel);
        output += `<span class="cmd-highlight">${pad(skill.name, 16)}</span>  <span class="cmd-cyan">${dots}</span>  <span class="cmd-dim">(${skill.level}/10 - ${skill.status})</span>\n`;
      });
      
      return output;
    }
  },

  projects: {
    description: "List development projects",
    usage: "projects",
    execute: () => {
      let output = `<span class="cmd-cyan">[ REPOSITORY / PROJECT SHOWCASE ]</span>\n\n`;
      projectsData.forEach((p, idx) => {
        output += `<span class="cmd-highlight">${idx + 1}. ${p.title}</span> [${p.status}]\n`;
        output += `   <span class="cmd-dim">Tagline:</span> ${p.tagline}\n`;
        output += `   <span class="cmd-dim">Tech:</span> ${p.technologies.join(", ")}\n\n`;
      });
      output += `<span class="cmd-cyan">Type 'contact' to reach out or explore cards below.</span>`;
      return output;
    }
  },

  "3d": {
    description: "Engage interactive 3D spatial crystal visualizer",
    usage: "3d",
    execute: () => {
      const btn = document.querySelector('[data-tab="spatial3d"]');
      if (btn) btn.click();
      return `<span class="cmd-cyan">✦ Switching to 3D Spatial Visualizer...</span>
Rotate with your mouse cursor or drag to view the crystal mesh in 3D space.`;
    }
  },

  status: {
    description: "Developer and OS status",
    usage: "status",
    execute: () => {
      return `
<span class="cmd-cyan">[ RAGHVENDRA.OS TELEMETRY ]</span>
● SYSTEM STATUS: ONLINE
● CURRENT FOCUS:
  - Primary Focus → Python & Frontend
  - Degree        → BCA Student
  - Practicing    → Problem Solving
  - Career Goal   → Aspiring Software Engineer
● ENVIRONMENT: BCA Curriculum / Self-Driven Practice
● TERMINAL: Interactive Web Shell v3.0.0`;
    }
  },

  github: {
    description: "Open GitHub profile",
    usage: "github",
    execute: () => {
      window.open(profileData.links.github, "_blank", "noopener,noreferrer");
      return `Opening GitHub: <a href="${profileData.links.github}" target="_blank" class="cmd-link">${profileData.links.github}</a> ... [OK]`;
    }
  },

  contact: {
    description: "Contact information",
    usage: "contact",
    execute: () => {
      return `
<span class="cmd-cyan">[ TRANSMISSION CHANNELS ]</span>
● GitHub:   <a href="${profileData.links.github}" target="_blank" class="cmd-link">${profileData.links.github}</a>
● LinkedIn: <a href="${profileData.links.linkedin}" target="_blank" class="cmd-link">${profileData.links.linkedin}</a> (Editable)
● Email:    <span class="cmd-highlight">${profileData.links.email}</span> (Editable)

<span class="cmd-dim">Feel free to connect or discuss collaborations!</span>`;
    }
  },

  "sudo hire raghvendra": {
    description: "Executive recruiter authorization",
    usage: "sudo hire raghvendra",
    execute: () => {
      return `
<span class="cmd-green">[AUTHORIZATION GRANTED]</span>

ACCESS LEVEL: UNRESTRICTED
CONFIRMATION: Permission granted.

<span class="cmd-cyan" style="font-size: 1.1em; font-weight: bold;">Good choice. 😎</span>

Initiating candidate protocol:
1. Passionate BCA student ready to build & learn.
2. Fast learner with strong computer science fundamentals.
3. Clean problem solver with genuine passion.

<span class="cmd-highlight">Action:</span> Let's connect! Check the contact section below.`;
    }
  },

  // Also support "sudo hire"
  "sudo hire": {
    description: "Executive recruiter authorization",
    usage: "sudo hire",
    execute: () => {
      return terminalCommands["sudo hire raghvendra"].execute();
    }
  },

  "sudo": {
    description: "Superuser execution",
    usage: "sudo <command>",
    execute: (args) => {
      if (args && args.toLowerCase().includes("hire")) {
        return terminalCommands["sudo hire raghvendra"].execute();
      }
      return `<span class="cmd-red">sudo: unknown command or insufficient permissions. Try 'sudo hire raghvendra'</span>`;
    }
  },

  joke: {
    description: "Display a programmer joke",
    usage: "joke",
    execute: () => {
      const jokes = [
        "STATUS:\nBuilding something...\nProbably.",
        "BUGS:\nThey're features until proven otherwise. 🐞",
        "COFFEE:\nOptional.\nDebugging:\nNot optional. ☕",
        "There are 10 types of people in the world:\nThose who understand binary, and those who don't.",
        "Why do programmers prefer dark mode?\nBecause light attracts bugs! 🐛",
        "git commit -m 'Fixed it for real this time (part 7)'"
      ];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      return `<span class="cmd-cyan">[ DEV HUMOR ]</span>\n${randomJoke}`;
    }
  },

  "cat resume": {
    description: "View resume status / download link",
    usage: "cat resume",
    execute: () => {
      return `
<span class="cmd-cyan">[ CANDIDATE DOSSIER: RAGHVENDRA PRATAP SINGH ]</span>
Title: Student | Frontend Developer | Problem Solver — Aspiring Software Engineer
Education: Bachelor of Computer Applications (BCA)
Core Skills: Python, Java, HTML5, CSS3, JavaScript, Databases, Git, GitHub
Projects: SIH Healthcare Application, Spam & Security Detection System
Download: <a href="${profileData.links.resumeUrl}" class="cmd-link" download>Download PDF Resume (Configured in profile.js)</a>`;
    }
  },

  matrix: {
    description: "Toggle matrix background effect",
    usage: "matrix",
    execute: () => {
      window.dispatchEvent(new CustomEvent("toggle-matrix-mode"));
      return `<span class="cmd-green">[MATRIX PROTOCOL TOGGLED]</span> Visual telemetry altered.`;
    }
  },

  reboot: {
    description: "Replay boot sequence",
    usage: "reboot",
    execute: () => {
      if (window.replayBootAnimation) {
        setTimeout(() => window.replayBootAnimation(), 150);
        return `<span class="cmd-cyan">[REBOOT INITIATED]</span> Replaying RAGHVENDRA.OS boot loader...`;
      }
      return `<span class="cmd-cyan">Rebooting...</span>`;
    }
  },

  date: {
    description: "Display current local date and time",
    usage: "date",
    execute: () => {
      return `<span class="cmd-cyan">SYSTEM TIME:</span> ${new Date().toLocaleString()}`;
    }
  },

  uptime: {
    description: "Display session uptime",
    usage: "uptime",
    execute: () => {
      const sessionSeconds = Math.floor((Date.now() - (window.__sessionStartTime || Date.now())) / 1000);
      const minutes = Math.floor(sessionSeconds / 60);
      const seconds = sessionSeconds % 60;
      return `<span class="cmd-cyan">RAGHVENDRA.OS UPTIME:</span> ${minutes}m ${seconds}s (Session Active)`;
    }
  },

  echo: {
    description: "Print arguments to console",
    usage: "echo <text>",
    execute: (args) => {
      return args ? args : `<span class="cmd-dim">(echo: empty argument)</span>`;
    }
  },

  ping: {
    description: "Test connectivity to Raghvendra's dev node",
    usage: "ping",
    execute: () => {
      return `PING raghvendra.dev (127.0.0.1): 56 data bytes
64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=0.042 ms
64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.038 ms
--- raghvendra.dev ping statistics ---
2 packets transmitted, 2 packets received, 0.0% packet loss`;
    }
  },

  firebase: {
    description: "Display Google Cloud Firebase backend telemetry & status",
    usage: "firebase",
    execute: () => {
      const isConfigured = Boolean(window.__firebaseConfigured);
      return `
<span class="cmd-cyan">[ GOOGLE CLOUD FIREBASE & VERCEL EDGE TELEMETRY ]</span>
● PLATFORM: Vercel Edge Global Network
● DATABASE: Google Cloud Firestore (NoSQL)
● STATUS:   <span class="${isConfigured ? 'cmd-green' : 'cmd-highlight'}">${isConfigured ? 'CONNECTED // LIVE FIRESTORE' : 'READY // DEMO SIMULATION MODE'}</span>
● CHANNELS:
  - Transmissions Collection : /transmissions (Recruiter & Visitor packets)
  - Telemetry Document       : /telemetry/visitors (Atomic visitor counter)
  - Edge Serverless Route    : /api/contact (Vercel Serverless Function)

${isConfigured ? '<span class="cmd-green">System is persisting live to Google Cloud.</span>' : '<span class="cmd-dim">To connect live credentials, update js/firebase-config.js (See DEPLOYMENT_GUIDE.md).</span>'}`;
    }
  },

  transmit: {
    description: "Transmit a message to Raghvendra's terminal HUD",
    usage: "transmit",
    execute: () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
        const nameInput = document.getElementById("tx-name");
        if (nameInput) setTimeout(() => nameInput.focus(), 600);
      }
      return `<span class="cmd-cyan">&gt; Navigating to SECURE TRANSMISSION CHANNEL... Focus set on packet transmitter.</span>`;
    }
  }
};

// --- FILE: js/audio.js ---
/**
 * Web Audio API Synthesizer Subsystem
 * RAGHVENDRA.OS Audio Feedback (Muted by default / Toggleable)
 */

class SoundSystem {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  initContext() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.initContext();
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.playChirp(880, 0.05, "sine");
    }
    return this.enabled;
  }

  playChirp(freq = 600, duration = 0.04, type = "sine") {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + duration);

      // Smooth attack and release to eliminate DC-offset pop
      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      // Audio fallback
    }
  }

  playClick() {
    this.playChirp(750, 0.03, "sine");
  }

  playKey() {
    this.playChirp(1200 + Math.random() * 200, 0.02, "triangle");
  }

  playBoot() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {}
  }
}

const soundFx = new SoundSystem();

// --- FILE: js/firebase-config.js ---
/**
 * Google Cloud Firebase Configuration
 * RAGHVENDRA.OS Cloud Telemetry & Transmission Subsystem
 * 
 * Instructions:
 * 1. Create a free project at https://console.firebase.google.com/
 * 2. Click "Add App" -> Web (</>) -> Register App
 * 3. Copy the "firebaseConfig" object credentials and replace the placeholder strings below.
 * 4. In Firebase Console, go to "Build" -> "Firestore Database" -> "Create database".
 * 5. In "Rules", paste the rules provided in the project's `firestore.rules` file.
 * 
 * Note: If placeholders are left as-is, RAGHVENDRA.OS automatically operates in
 * DEMO / SIMULATION MODE with realistic HUD packet transmission feedback,
 * preventing any crash or network errors!
 */

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE",
  measurementId: "YOUR_MEASUREMENT_ID_HERE"
};

/**
 * Validates if actual Firebase credentials have been configured
 * @returns {boolean}
 */
function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("YOUR_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.includes("YOUR_")
  );
}

// --- FILE: js/firebase-service.js ---
/**
 * Google Cloud Firebase Service
 * RAGHVENDRA.OS Cloud Backend Subsystem
 * 
 * Provides resilient Cloud Firestore integration for:
 * 1. Recruiter & Visitor message transmissions
 * 2. Real-time global visitor telemetry
 * 
 * Features:
 * - Dynamic ESM loader for Firebase v10 SDK
 * - Graceful zero-error fallback to DEMO SIMULATION mode when unconfigured or offline
 * - LocalStorage persistence for demo testing
 */

let db = null;
let firebaseApp = null;
let isInitialized = false;
let initPromise = null;

// Expose configuration status to global window for HUD and terminal
window.__firebaseConfigured = isFirebaseConfigured();

/**
 * Initializes the Firebase Modular SDK if credentials are valid
 */
async function initFirebaseService() {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    if (!isFirebaseConfigured()) {
      return { status: "DEMO_MODE", message: "Firebase credentials not configured. Operating in Demo Simulation Mode." };
    }

    try {
      // Dynamic import from official Google CDN (v10 modular SDK)
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js");
      const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js");

      firebaseApp = initializeApp(firebaseConfig);
      db = getFirestore(firebaseApp);
      isInitialized = true;
      return { status: "CONNECTED", message: "Connected to Google Cloud Firebase Firestore." };
    } catch (err) {
      console.warn("RAGHVENDRA.OS: Firebase SDK failed to initialize. Falling back to Demo Mode.", err);
      return { status: "FALLBACK_DEMO", message: "Network/SDK error. Falling back to Demo Mode." };
    }
  })();

  return initPromise;
}

/**
 * Transmits a recruiter or visitor message packet to Cloud Firestore
 * @param {Object} payload { name, email, subject, message }
 * @returns {Promise<{ success: boolean, mode: string, packetId: string, timestamp: string, note?: string }>}
 */
async function sendTransmission({ name, email, subject, message }) {
  await initFirebaseService();

  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim();
  const trimmedSubject = (subject || "General Inquiry").trim();
  const trimmedMessage = (message || "").trim();

  // Basic Validation
  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    throw new Error("Missing required fields: Name, Contact Channel, and Message payload are mandatory.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error("Invalid transmission channel format. Please supply a valid email address.");
  }

  // Generate packet telemetry ID
  const packetId = `TX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const timestamp = new Date().toISOString();

  // 1. Live Firestore Execution
  if (isInitialized && db) {
    try {
      const { collection, addDoc, serverTimestamp } = await import(
        "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js"
      );

      const docRef = await addDoc(collection(db, "transmissions"), {
        packetId,
        name: trimmedName.slice(0, 100),
        email: trimmedEmail.slice(0, 150),
        subject: trimmedSubject.slice(0, 100),
        message: trimmedMessage.slice(0, 3000),
        createdAt: serverTimestamp(),
        isoDate: timestamp,
        status: "unread",
        meta: {
          userAgent: navigator.userAgent.slice(0, 150),
          language: navigator.language || "en",
          platform: navigator.platform || "unknown"
        }
      });

      return {
        success: true,
        mode: "LIVE_FIREBASE",
        packetId: docRef.id || packetId,
        timestamp,
        note: "Packet successfully written to Google Cloud Firestore database."
      };
    } catch (dbErr) {
      console.warn("Firestore live write failed, saving to local simulated storage:", dbErr);
    }
  }

  // 2. Demo / Simulation Mode Execution
  // Simulate network packet transmission latency (300-600ms)
  await new Promise((r) => setTimeout(r, 450));

  try {
    const localStoreKey = "raghvendra_os_transmissions";
    const existing = JSON.parse(localStorage.getItem(localStoreKey) || "[]");
    existing.unshift({
      packetId,
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      timestamp,
      mode: "DEMO_SIMULATION"
    });
    localStorage.setItem(localStoreKey, JSON.stringify(existing.slice(0, 25)));
  } catch {
    // LocalStorage fallback ignores quota errors
  }

  return {
    success: true,
    mode: "DEMO_SIMULATION",
    packetId,
    timestamp,
    note: isFirebaseConfigured()
      ? "Transmitted via local buffer (Firestore offline)."
      : "Demo Mode: Message captured locally. Connect your Firebase credentials in js/firebase-config.js to persist live to Google Cloud."
  };
}

/**
 * Records a page visit / telemetry ping in Cloud Firestore or local session
 * @returns {Promise<{ count: number, mode: string }>}
 */
async function recordVisitorPing() {
  await initFirebaseService();

  // 1. Live Firestore Visitor Counter
  if (isInitialized && db) {
    try {
      const { doc, getDoc, setDoc, updateDoc, increment } = await import(
        "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js"
      );

      const telemetryRef = doc(db, "telemetry", "visitors");
      const docSnap = await getDoc(telemetryRef);

      let currentCount = 1;
      if (docSnap.exists()) {
        await updateDoc(telemetryRef, { count: increment(1) });
        currentCount = (docSnap.data().count || 0) + 1;
      } else {
        await setDoc(telemetryRef, { count: 1, initializedAt: new Date().toISOString() });
        currentCount = 1;
      }

      return { count: currentCount, mode: "LIVE_FIREBASE" };
    } catch (err) {
      console.warn("Firestore telemetry ping failed:", err);
    }
  }

  // 2. Demo / Fallback Visitor Telemetry
  let count = 128; // Starting realistic base
  try {
    const key = "raghvendra_os_pings";
    const stored = parseInt(localStorage.getItem(key) || "0", 10);
    count += stored + 1;
    localStorage.setItem(key, String(stored + 1));
  } catch {
    count += 1;
  }

  return { count, mode: "DEMO_SIMULATION" };
}

/**
 * Returns active backend diagnostic status
 */
function getBackendStatus() {
  const configured = isFirebaseConfigured();
  return {
    isConfigured: configured,
    isLive: isInitialized,
    mode: configured ? (isInitialized ? "GOOGLE_CLOUD_FIREBASE" : "CONNECTING...") : "DEMO_SIMULATION",
    platform: "Vercel Edge / Google Cloud Firestore"
  };
}

// --- FILE: js/background.js ---
/**
 * Subtle Particle Constellation & Optional Matrix Mode Background
 * RAGHVENDRA.OS Background Subsystem
 */

function initBackground({ matrixOnly = false } = {}) {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixCtx = matrixCanvas ? matrixCanvas.getContext("2d") : null;

  let width = window.innerWidth;
  let height = window.innerHeight;
  if (matrixCanvas) {
    matrixCanvas.width = width;
    matrixCanvas.height = height;
  }

  // Matrix Rain Mode (Optional Easter Egg via terminal `matrix` command)
  let updateMatrixDimensions = () => {};
  if (matrixCanvas && matrixCtx) {
    const chars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:=+*~#";
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = Array(columns).fill(1);
    let matrixActive = false;

    updateMatrixDimensions = () => {
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
    };

    window.addEventListener("toggle-matrix-mode", () => {
      matrixActive = !matrixActive;
      matrixCanvas.classList.toggle("active", matrixActive);
      if (!matrixActive && matrixCtx) {
        matrixCtx.clearRect(0, 0, width, height);
      }
    });

    function drawMatrix() {
      if (matrixActive && !prefersReducedMotion) {
        matrixCtx.fillStyle = "rgba(7, 7, 9, 0.12)";
        matrixCtx.fillRect(0, 0, width, height);

        matrixCtx.fillStyle = "#34D399";
        matrixCtx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = chars.charAt(Math.floor(Math.random() * chars.length));
          matrixCtx.fillText(text, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      if (!prefersReducedMotion) {
        requestAnimationFrame(drawMatrix);
      }
    }

    if (!prefersReducedMotion) {
      drawMatrix();
    }
  }

  if (matrixOnly) {
    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (matrixCanvas) {
        matrixCanvas.width = width;
        matrixCanvas.height = height;
        updateMatrixDimensions();
      }
    });
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.id = "particle-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 20000), 60);
  const maxDistance = 140;
  const mouse = { x: null, y: null, radius: width < 768 ? 90 : 150 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.42;
      this.vy = (Math.random() - 0.5) * 0.42;
      this.radius = Math.random() * 1.4 + 0.8;
      this.baseAlpha = Math.random() * 0.35 + 0.15;
      // Mix luminous emerald (#34D399) & warm amber (#F59E0B)
      this.rgb = Math.random() > 0.3 ? "52, 211, 153" : "245, 158, 11";
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 0.9;
          this.y -= (dy / dist) * force * 0.9;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.rgb}, ${this.baseAlpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function handlePointerMove(clientX, clientY) {
    mouse.x = clientX;
    mouse.y = clientY;
  }

  function handlePointerLeave() {
    mouse.x = null;
    mouse.y = null;
  }

  window.addEventListener("mousemove", (e) => handlePointerMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener("mouseout", handlePointerLeave, { passive: true });

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    mouse.radius = width < 768 ? 90 : 150;

    if (matrixCanvas) {
      matrixCanvas.width = width;
      matrixCanvas.height = height;
      updateMatrixDimensions();
    }

    for (let i = 0; i < particles.length; i++) {
      if (particles[i].x > width) particles[i].x = Math.random() * width;
      if (particles[i].y > height) particles[i].y = Math.random() * height;
    }

    if (prefersReducedMotion) {
      renderFrame(false);
    }
  });

  function renderFrame(shouldUpdate = true) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      if (shouldUpdate) particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.14;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }

      if (shouldUpdate && mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(245, 158, 11, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    renderFrame(true);
    requestAnimationFrame(animate);
  }

  if (prefersReducedMotion) {
    renderFrame(false);
  } else {
    animate();
  }
}

// --- FILE: js/flow-field-bg.js ---
/**
 * ThreeUI PortalFieldCollection Runtime Controller (Variant: "flow-field")
 * Mirrors NeuformBatchEffects.tsx (`FlowField` / `PortalFieldCollection`)
 * Configured props:
 *   variant="flow-field", speed=1.00, size=1.00, length=1.00,
 *   density=1.00, opacity=1.00, hue=0, saturation=1.00, brightness=1.00
 *
 * Enhanced with real-time parent-to-iframe pointer forwarding so the 2,500
 * warm amber, gold, and coral simplex-noise particles react to cursor movement
 * anywhere over the portfolio.
 */

const CONFIGURED_FLOW_PROPS = {
  variant: "flow-field",
  speed: 1.0,
  size: 1.0,
  length: 1.0,
  density: 1.0,
  opacity: 1.0,
  hue: 0,
  saturation: 1.0,
  brightness: 1.0
};

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function scaleCount(base, density, minimum = 1) {
  return Math.max(minimum, Math.round(base * density));
}

function patchFlowFieldSource(source, { size, length, density }) {
  return source
    .replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/, "")
    .replace("const PARTICLE_COUNT = 2500;", `const PARTICLE_COUNT = ${scaleCount(2500, density, 300)};`)
    .replace("let NOISE_SCALE = 0.0025;", `let NOISE_SCALE = ${Number((0.0025 / length).toFixed(6))};`)
    .replace("time += 0.0008;", "time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);")
    .replace(
      "let vx = Math.cos(angle) * p.speed * SPEED;",
      "let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);"
    )
    .replace(
      "let vy = Math.sin(angle) * p.speed * SPEED;",
      "let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);"
    )
    .replace("ctx.lineWidth = p.size;", `ctx.lineWidth = p.size * ${Number(size.toFixed(3))};`);
}

function buildFocusedFlowDocument(rawSource, props) {
  const safeSpeed = clamp(props.speed, 0, 3);
  const safeSize = clamp(props.size, 0.05, 200);
  const safeLength = clamp(props.length, 0.35, 2.5);
  const safeDensity = clamp(props.density, 0.25, 2.5);
  const safeOpacity = clamp(props.opacity, 0.05, 1);

  const background = "#0a0a0a";
  const targets = [{ selector: "#canvas", role: "background" }];
  const targetJson = JSON.stringify(targets).replace(/</g, "\\u003c");
  const controlsJson = JSON.stringify({
    mode: "dark",
    speed: safeSpeed,
    size: safeSize,
    gap: 2,
    length: safeLength,
    density: safeDensity,
    strokeWidth: 1,
    opacity: safeOpacity
  }).replace(/</g, "\\u003c");

  const patchedSource = patchFlowFieldSource(rawSource, {
    size: safeSize,
    length: safeLength,
    density: safeDensity
  });

  const focusStyle = `<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${background} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
</style>`;

  const controlScript = `<script data-threeui-controls>
(function () {
  var controls = ${controlsJson};
  window.__SF_CONTROLS = controls;
  var origin = performance.now();
  var virtual = 0;
  var last = origin;
  var performanceNow = performance.now.bind(performance);
  var dateNow = Date.now.bind(Date);
  var dateOrigin = dateNow();
  performance.now = function () {
    var real = performanceNow();
    virtual += (real - last) * (controls.speed || 0);
    last = real;
    return origin + virtual;
  };
  Date.now = function () {
    return dateOrigin + (performance.now() - origin);
  };
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (callback) {
    return raf(function () {
      callback(performance.now());
    });
  };
  function applyVisual() {
    var opacity = controls.opacity == null ? 1 : controls.opacity;
    Array.prototype.forEach.call(document.querySelectorAll('[data-threeui-role]'), function (element) {
      element.style.opacity = String(opacity);
    });
  }
  window.addEventListener('message', function (event) {
    if (!event.data) return;
    if (event.data.type === 'threeui-controls') {
      var next = event.data.controls || {};
      Object.keys(next).forEach(function (key) { controls[key] = next[key]; });
      applyVisual();
    }
    if (event.data.type === 'threeui-pointer') {
      if (event.data.active) {
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: event.data.x, clientY: event.data.y }));
      } else {
        window.dispatchEvent(new Event('mouseleave'));
      }
    }
  });
  window.__SF_APPLY_CONTROLS = applyVisual;
})();
</script>`;

  const focusScript = `<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${targetJson};
    var roots = [];
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) { document.body.appendChild(root); });
    Array.prototype.slice.call(document.body.children).forEach(function (child) {
      if (!child.hasAttribute('data-threeui-role') && child.tagName !== 'SCRIPT') {
        child.setAttribute('data-threeui-residual', '');
      }
    });
    document.body.setAttribute('data-threeui-ready', '');
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 60); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
</script>`;

  return patchedSource
    .replace(/<head([^>]*)>/i, `<head$1>${controlScript}${focusStyle}`)
    .replace(/<\/body>/i, `${focusScript}</body>`);
}

async function initFlowFieldBackground(overrides = {}) {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  const props = { ...CONFIGURED_FLOW_PROPS, ...overrides };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activeSpeed = prefersReducedMotion ? 0 : props.speed;

  let rawSource = "";
  try {
    const res = await fetch("./src/shaders/neuform-isolated/sources/flow-field.html");
    if (res.ok) rawSource = await res.text();
  } catch {
    // Graceful fallback handled below
  }

  if (!rawSource) return false;

  const srcDoc = buildFocusedFlowDocument(rawSource, { ...props, speed: activeSpeed });

  const frameWrap = document.createElement("div");
  frameWrap.className = "shader-frame flow-field-bg-frame";
  frameWrap.setAttribute("aria-hidden", "true");

  const filterParts = [];
  if (props.hue !== 0) filterParts.push(`hue-rotate(${props.hue}deg)`);
  if (props.saturation !== 1) filterParts.push(`saturate(${props.saturation})`);
  if (props.brightness !== 1) filterParts.push(`brightness(${props.brightness})`);

  const iframe = document.createElement("iframe");
  iframe.title = "Flow Field";
  iframe.srcdoc = srcDoc;
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.loading = "eager";
  Object.assign(iframe.style, {
    display: "block",
    width: "100%",
    height: "100%",
    border: "0",
    background: "#0a0a0a",
    pointerEvents: "none",
    ...(filterParts.length ? { filter: filterParts.join(" ") } : {})
  });

  frameWrap.appendChild(iframe);
  container.appendChild(frameWrap);

  // Forward parent cursor coordinates so particles ripple around the cursor anywhere on the page
  if (!prefersReducedMotion) {
    let rafPending = false;
    let lastX = -9999;
    let lastY = -9999;

    window.addEventListener(
      "mousemove",
      (e) => {
        lastX = e.clientX;
        lastY = e.clientY;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          iframe.contentWindow?.postMessage(
            { type: "threeui-pointer", active: true, x: lastX, y: lastY },
            "*"
          );
        });
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      iframe.contentWindow?.postMessage({ type: "threeui-pointer", active: false }, "*");
    });

    // Pause animation smoothly when tab is hidden
    document.addEventListener("visibilitychange", () => {
      const nextSpeed = document.hidden ? 0 : activeSpeed;
      iframe.contentWindow?.postMessage(
        {
          type: "threeui-controls",
          controls: { ...props, speed: nextSpeed }
        },
        "*"
      );
    });
  }

  return true;
}

// --- FILE: js/cursor.js ---
/**
 * Global Cyberpunk Interactive Cursor Component
 * Reusable, zero-leak, 60fps requestAnimationFrame cursor system featuring:
 * - Glowing white core dot with cyan neon bloom (#00E5FF)
 * - Spring-lagged holographic ring with cyan -> electric purple (#A855F7) gradient border
 * - Pooled Canvas 2D glowing particle trail + expanding click ripples + burst particles
 * - Delegated magnetic attraction (supports dynamically rendered buttons & nav links)
 * - "VIEW PROJECT" circular orb + soft neon glow on hovered .project-card
 * - Auto-disabled on touch devices & prefers-reduced-motion
 */

const MAG_BTN_SELECTOR =
  ".btn, .magnetic-btn, .cmd-chip, .terminal-tab-btn, .filter-btn, .social-icon-btn, .btn-icon-hud, .code-copy-btn, .modal-close-btn";
const NAV_SELECTOR = ".nav-link, .nav-brand, .footer-nav a, .footer-socials a";
const PROJECT_CARD_SELECTOR = ".project-card";
const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [role="button"]';

function initCustomCursor() {
  const coarseQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (coarseQuery.matches || motionQuery.matches) {
    return null;
  }

  // Prevent duplicate mounts if called more than once
  if (window.__cyberCursorInstance) {
    return window.__cyberCursorInstance;
  }

  const ac = new AbortController();
  const { signal } = ac;

  // 1. Canvas layer for particle trail, click ripples, and click bursts
  const canvas = document.createElement("canvas");
  canvas.className = "cyber-cursor-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // 2. Main glowing white dot with cyan neon lighting
  const dot = document.createElement("div");
  dot.className = "modern-cursor-dot cyber-cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);

  // 3. Outer holographic cyan/purple gradient ring
  const ring = document.createElement("div");
  ring.className = "modern-cursor-ring cyber-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = `<span class="cyber-cursor-label font-mono">VIEW PROJECT</span>`;
  document.body.appendChild(ring);

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  // Cursor & Physics State
  let mouseX = -120;
  let mouseY = -120;
  let prevX = -120;
  let prevY = -120;
  let ringX = -120;
  let ringY = -120;
  let visible = false;
  let insideIframe = false;
  let rafId = 0;

  // Contextual Targets
  let activeMagnetEl = null;
  let activeProjectEl = null;
  let hoverMode = "default"; // default | nav | button | project | generic

  // Object-pooled particles & ripples (avoids GC churn & memory leaks)
  const MAX_PARTICLES = 110;
  const particles = [];
  const ripples = [];
  const COLORS = ["0, 229, 255", "168, 85, 247", "255, 255, 255"];

  function spawnParticle(x, y, vx, vy, radius, decay, colorIdx) {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }
    particles.push({
      x,
      y,
      vx,
      vy,
      radius,
      alpha: 0.9,
      decay,
      rgb: COLORS[colorIdx % COLORS.length]
    });
  }

  function spawnRipple(x, y) {
    if (ripples.length > 10) ripples.shift();
    ripples.push({
      x,
      y,
      radius: 8,
      maxRadius: 68,
      alpha: 0.95
    });
  }

  function setVisibility(show) {
    const next = show && !insideIframe;
    dot.style.opacity = next ? "1" : "0";
    ring.style.opacity = next ? "1" : "0";
    canvas.style.opacity = next ? "1" : "0";
  }

  function clearMagnet() {
    if (activeMagnetEl) {
      activeMagnetEl.style.transform = "";
      activeMagnetEl = null;
    }
  }

  function clearProjectGlow() {
    if (activeProjectEl) {
      activeProjectEl.classList.remove("cyber-card-neon");
      activeProjectEl = null;
    }
  }

  function updateModeClass(mode) {
    hoverMode = mode;
    ring.classList.toggle("cursor-hover", mode === "generic");
    ring.classList.toggle("cursor-nav-hover", mode === "nav");
    ring.classList.toggle("cursor-magnetic", mode === "button");
    ring.classList.toggle("cursor-card-hover", mode === "project");
    dot.classList.toggle("cursor-dot-hidden", mode === "button" || mode === "project");
  }

  // Pointer Move
  window.addEventListener(
    "mousemove",
    (e) => {
      insideIframe = false;
      if (!visible) {
        visible = true;
        ringX = e.clientX;
        ringY = e.clientY;
        prevX = e.clientX;
        prevY = e.clientY;
      }
      setVisibility(true);

      prevX = mouseX;
      prevY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Apply subtle magnetic pull to current hovered button or nav link
      if (activeMagnetEl) {
        const rect = activeMagnetEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxPullX = hoverMode === "nav" ? 5 : 8;
        const maxPullY = hoverMode === "nav" ? 3.5 : 6;
        const pullX = Math.max(-maxPullX, Math.min(maxPullX, (mouseX - cx) * 0.2));
        const pullY = Math.max(-maxPullY, Math.min(maxPullY, (mouseY - cy) * 0.22));
        activeMagnetEl.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
      }

      // Spawn glowing trail particles based on pointer travel distance
      const dx = mouseX - prevX;
      const dy = mouseY - prevY;
      const dist = Math.hypot(dx, dy);
      if (dist > 2.5) {
        const count = dist > 18 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const jitterX = (Math.random() - 0.5) * 0.7;
          const jitterY = (Math.random() - 0.5) * 0.7;
          const colorIdx = Math.random() > 0.45 ? 0 : Math.random() > 0.35 ? 1 : 2;
          spawnParticle(
            mouseX + (Math.random() - 0.5) * 4,
            mouseY + (Math.random() - 0.5) * 4,
            dx * 0.06 + jitterX,
            dy * 0.06 + jitterY,
            Math.random() * 2 + 1.2,
            0.032 + Math.random() * 0.02,
            colorIdx
          );
        }
      }
    },
    { passive: true, signal }
  );

  // Click Ripple + Particle Burst
  window.addEventListener(
    "mousedown",
    (e) => {
      if (insideIframe) return;
      ring.classList.add("cursor-clicking");
      spawnRipple(e.clientX, e.clientY);

      const burstCount = 16;
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 2.8;
        spawnParticle(
          e.clientX,
          e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          Math.random() * 2.2 + 1.4,
          0.03 + Math.random() * 0.02,
          i
        );
      }
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "mouseup",
    () => {
      ring.classList.remove("cursor-clicking");
    },
    { passive: true, signal }
  );

  // Delegated Hover State Machine (works for dynamic skills, modals, nav, project cards)
  document.addEventListener(
    "mouseover",
    (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      if (target.tagName === "IFRAME") {
        insideIframe = true;
        setVisibility(false);
        return;
      }

      const btnEl = target.closest(MAG_BTN_SELECTOR);
      if (btnEl) {
        if (activeMagnetEl && activeMagnetEl !== btnEl) clearMagnet();
        activeMagnetEl = btnEl;
        clearProjectGlow();
        updateModeClass("button");
        return;
      }

      const navEl = target.closest(NAV_SELECTOR);
      if (navEl) {
        if (activeMagnetEl && activeMagnetEl !== navEl) clearMagnet();
        activeMagnetEl = navEl;
        clearProjectGlow();
        updateModeClass("nav");
        return;
      }

      const projEl = target.closest(PROJECT_CARD_SELECTOR);
      if (projEl) {
        clearMagnet();
        if (activeProjectEl && activeProjectEl !== projEl) clearProjectGlow();
        activeProjectEl = projEl;
        activeProjectEl.classList.add("cyber-card-neon");
        updateModeClass("project");
        return;
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        clearMagnet();
        clearProjectGlow();
        updateModeClass("generic");
      }
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseout",
    (e) => {
      const rel = e.relatedTarget;

      if (e.target && e.target.tagName === "IFRAME") {
        insideIframe = false;
        if (visible) setVisibility(true);
      }

      if (activeMagnetEl && (!rel || !rel.closest || !rel.closest(MAG_BTN_SELECTOR + ", " + NAV_SELECTOR))) {
        clearMagnet();
      }

      if (activeProjectEl && (!rel || !rel.closest || !rel.closest(PROJECT_CARD_SELECTOR))) {
        clearProjectGlow();
      }

      if (!rel || !rel.closest) {
        updateModeClass("default");
        return;
      }

      if (rel.closest(MAG_BTN_SELECTOR)) {
        updateModeClass("button");
      } else if (rel.closest(NAV_SELECTOR)) {
        updateModeClass("nav");
      } else if (rel.closest(PROJECT_CARD_SELECTOR)) {
        activeProjectEl = rel.closest(PROJECT_CARD_SELECTOR);
        activeProjectEl.classList.add("cyber-card-neon");
        updateModeClass("project");
      } else if (rel.closest(INTERACTIVE_SELECTOR)) {
        updateModeClass("generic");
      } else {
        updateModeClass("default");
      }
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseleave",
    () => {
      visible = false;
      clearMagnet();
      clearProjectGlow();
      setVisibility(false);
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseenter",
    () => {
      visible = true;
      setVisibility(true);
    },
    { passive: true, signal }
  );

  window.addEventListener("resize", resizeCanvas, { passive: true, signal });

  // Animation Loop (Spring Ring + Canvas Trail & Ripples)
  function render() {
    // Target point for outer ring (soft magnetic lock on buttons/nav)
    let targetX = mouseX;
    let targetY = mouseY;

    if (activeMagnetEl && (hoverMode === "button" || hoverMode === "nav")) {
      const rect = activeMagnetEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const attract = hoverMode === "button" ? 0.35 : 0.25;
      targetX = mouseX + (cx - mouseX) * attract;
      targetY = mouseY + (cy - mouseY) * attract;
    }

    const vx = (targetX - ringX) * 0.2;
    const vy = (targetY - ringY) * 0.2;
    ringX += vx;
    ringY += vy;

    // Subtle velocity stretch only in normal movement
    if (hoverMode === "default") {
      const speed = Math.min(Math.hypot(vx, vy), 20);
      if (speed > 1.2) {
        const angle = Math.atan2(vy, vx);
        const stretch = Math.min(speed * 0.015, 0.24);
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) rotate(${angle.toFixed(3)}rad) scale(${(1 + stretch).toFixed(3)}, ${(1 - stretch * 0.55).toFixed(3)})`;
      } else {
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }
    } else {
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
    }

    // Draw Canvas Particles & Ripples
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.alpha -= p.decay;
      p.radius *= 0.975;

      if (p.alpha <= 0.02 || p.radius <= 0.25) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(3)})`;
      ctx.shadowColor = `rgba(${p.rgb}, 0.85)`;
      ctx.shadowBlur = 8;
      ctx.fill();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += (r.maxRadius - r.radius) * 0.16;
      r.alpha -= 0.045;

      if (r.alpha <= 0.02) {
        ripples.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(r.x - r.radius, r.y - r.radius, r.x + r.radius, r.y + r.radius);
      grad.addColorStop(0, `rgba(0, 229, 255, ${r.alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(168, 85, 247, ${r.alpha.toFixed(3)})`);

      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = "rgba(0, 229, 255, 0.7)";
      ctx.shadowBlur = 10;
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  function destroy() {
    cancelAnimationFrame(rafId);
    ac.abort();
    clearMagnet();
    clearProjectGlow();
    canvas.remove();
    dot.remove();
    ring.remove();
    delete window.__cyberCursorInstance;
  }

  // Disable immediately on first touch or if reduced-motion becomes active
  window.addEventListener("touchstart", destroy, { once: true, passive: true, signal });
  motionQuery.addEventListener(
    "change",
    (e) => {
      if (e.matches) destroy();
    },
    { signal }
  );

  const instance = { destroy };
  window.__cyberCursorInstance = instance;
  return instance;
}

// --- FILE: js/three-scene.js ---
/**
 * Interactive 3D Geometric Centerpiece Subsystem
 * High-DPI Canvas 3D Icosahedron + Nested Octahedron + Orbital Rings
 * Styled in #00E5FF (Cyan), #8B5CF6 (Violet), #A3FFCB (Highlight)
 */

function init3DScene() {
  const container = document.getElementById("hero-3d-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.className = "hero-3d-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = container.clientWidth || 460;
  let height = container.clientHeight || 380;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = container.clientWidth || 460;
    height = container.clientHeight || 380;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  let focalLength = Math.min(width, height) * 0.9;
  let scale = Math.min(width, height) * 0.31;

  let rotX = 0.24;
  let rotY = 0.45;
  let rotZ = 0;
  let targetRotX = 0.24;
  let targetRotY = 0.45;
  let isHovered = false;
  let pulseScale = 1;

  function onPointerMove(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const nx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
    const ny = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
    targetRotY = nx * 0.85;
    targetRotX = -ny * 0.7;
    isHovered = true;
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80
      ) {
        onPointerMove(e.clientX, e.clientY);
      } else {
        isHovered = false;
      }
    },
    { passive: true }
  );

  canvas.addEventListener("click", () => {
    pulseScale = 1.18;
  });

  // Icosahedron Vertices
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ];

  const vertices = rawVertices.map((v) => {
    const len = Math.hypot(v[0], v[1], v[2]);
    return { x: v[0] / len, y: v[1] / len, z: v[2] / len };
  });

  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (Math.abs(d - 1.051) < 0.2) {
        edges.push([i, j]);
      }
    }
  }

  // Inner Octahedron
  const coreVertices = [
    { x: 0, y: 0.62, z: 0 },
    { x: 0, y: -0.62, z: 0 },
    { x: 0.62, y: 0, z: 0 },
    { x: -0.62, y: 0, z: 0 },
    { x: 0, y: 0, z: 0.62 },
    { x: 0, y: 0, z: -0.62 }
  ];

  const coreEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  // Orbital Rings
  const ring1Particles = Array.from({ length: 38 }, (_, i) => ({
    angle: (i / 38) * Math.PI * 2,
    radius: 1.52,
    speed: 0.01,
    tilt: 0.45,
    size: (i % 3 === 0 ? 2.1 : 1.3)
  }));

  const ring2Particles = Array.from({ length: 32 }, (_, i) => ({
    angle: (i / 32) * Math.PI * 2,
    radius: 1.82,
    speed: -0.008,
    tilt: -0.52,
    size: (i % 4 === 0 ? 2.2 : 1.3)
  }));

  window.addEventListener(
    "resize",
    () => {
      resizeCanvas();
      scale = Math.min(width, height) * 0.31;
      focalLength = Math.min(width, height) * 0.9;
      if (prefersReducedMotion) drawFrame(false);
    },
    { passive: true }
  );

  function projectPoint(point, rx, ry, rz, currentScale) {
    const x1 = point.x * Math.cos(ry) + point.z * Math.sin(ry);
    const y1 = point.y;
    const z1 = -point.x * Math.sin(ry) + point.z * Math.cos(ry);

    const x2 = x1;
    const y2 = y1 * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = y1 * Math.sin(rx) + z1 * Math.cos(rx);

    const x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
    const y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
    const z3 = z2;

    const dist = 3.2;
    const zProj = z3 + dist;
    const factor = focalLength / (zProj > 0.1 ? zProj : 0.1);

    return {
      x: width / 2 + x3 * currentScale * (factor / focalLength),
      y: height / 2 + y3 * currentScale * (factor / focalLength),
      z: z3
    };
  }

  function drawFrame(advance = true) {
    ctx.clearRect(0, 0, width, height);

    if (advance) {
      if (isHovered) {
        rotX += (targetRotX - rotX) * 0.08;
        rotY += (targetRotY - rotY) * 0.08;
      } else {
        rotY += 0.0055;
        rotX += Math.sin(Date.now() * 0.001) * 0.0018;
      }
      rotZ += 0.0012;
      pulseScale += (1 - pulseScale) * 0.08;
    }

    const currentScale = scale * pulseScale;

    // Ambient Radial Glow
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      10,
      width / 2,
      height / 2,
      currentScale * 1.9
    );
    grad.addColorStop(0, "rgba(16, 185, 129, 0.18)");
    grad.addColorStop(0.55, "rgba(245, 158, 11, 0.08)");
    grad.addColorStop(1, "rgba(7, 7, 9, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const projectedOuter = vertices.map((v) => projectPoint(v, rotX, rotY, rotZ, currentScale));

    // Outer Edges
    for (let i = 0; i < edges.length; i++) {
      const [idxA, idxB] = edges[i];
      const pA = projectedOuter[idxA];
      const pB = projectedOuter[idxB];
      const avgZ = (pA.z + pB.z) / 2;
      const alpha = Math.max(0.18, Math.min(0.85, (avgZ + 1.2) / 2.4));

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.strokeStyle = `rgba(52, 211, 153, ${alpha * 0.78})`;
      ctx.lineWidth = alpha > 0.5 ? 1.45 : 0.85;
      ctx.stroke();
    }

    // Inner Octahedron
    const projectedCore = coreVertices.map((v) =>
      projectPoint(v, -rotX * 1.2, -rotY * 1.3, rotZ, currentScale * 0.58)
    );
    for (let i = 0; i < coreEdges.length; i++) {
      const [idxA, idxB] = coreEdges[i];
      const pA = projectedCore[idxA];
      const pB = projectedCore[idxB];
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.78)";
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    // Outer Nodes
    for (let i = 0; i < projectedOuter.length; i++) {
      const p = projectedOuter[i];
      const alpha = Math.max(0.25, Math.min(0.95, (p.z + 1.2) / 2.4));
      const radius = Math.max(1.8, (p.z + 1.5) * 1.35);

      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? `rgba(167, 243, 208, ${alpha})` : `rgba(250, 250, 250, ${alpha})`;
      ctx.fill();
    }

    // Orbital Rings
    ring1Particles.forEach((p) => {
      if (advance) p.angle += p.speed;
      const rx = Math.cos(p.angle) * p.radius;
      const ry = Math.sin(p.angle) * Math.sin(p.tilt) * p.radius;
      const rz = Math.sin(p.angle) * Math.cos(p.tilt) * p.radius;
      const proj = projectPoint({ x: rx, y: ry, z: rz }, rotX * 0.5, rotY * 0.5, rotZ * 0.3, currentScale);
      const alpha = Math.max(0.2, Math.min(0.85, (proj.z + 2) / 4));
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(52, 211, 153, ${alpha})`;
      ctx.fill();
    });

    ring2Particles.forEach((p) => {
      if (advance) p.angle += p.speed;
      const rx = Math.cos(p.angle) * p.radius;
      const ry = Math.sin(p.angle) * Math.sin(p.tilt) * p.radius;
      const rz = Math.sin(p.angle) * Math.cos(p.tilt) * p.radius;
      const proj = projectPoint({ x: rx, y: ry, z: rz }, rotX * 0.3, -rotY * 0.4, rotZ * 0.5, currentScale);
      const alpha = Math.max(0.2, Math.min(0.8, (proj.z + 2) / 4));
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 158, 11, ${alpha})`;
      ctx.fill();
    });
  }

  function animate() {
    drawFrame(true);
    requestAnimationFrame(animate);
  }

  if (prefersReducedMotion) {
    drawFrame(false);
  } else {
    animate();
  }
}

// --- FILE: js/tilt3d.js ---
/**
 * Subtle 3D Perspective Card Tilt & Specular Glare Subsystem
 * Respects touch devices and prefers-reduced-motion.
 */

function init3DCardTilt() {
  if (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const cardSelectors = [
    ".project-card",
    ".skill-card",
    ".glass-card",
    ".terminal-card"
  ];

  function applyTiltToElement(card) {
    if (card.__has3dTilt) return;
    card.__has3dTilt = true;

    let glare = card.querySelector(".card-glare");
    if (!glare) {
      glare = document.createElement("div");
      glare.className = "card-glare";
      card.appendChild(glare);
    }

    let isHovering = false;
    let maxTilt = 4.5;
    if (card.classList.contains("terminal-card")) maxTilt = 2.5;
    if (card.classList.contains("contact-channels-card") || card.classList.contains("about-main-card")) maxTilt = 2.2;

    card.addEventListener("mouseenter", () => {
      isHovering = true;
      card.style.transition = "transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease";
      glare.style.opacity = "1";
    });

    card.addEventListener(
      "mousemove",
      (e) => {
        if (!isHovering) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const normX = (x - cx) / (cx || 1);
        const normY = (y - cy) / (cy || 1);

        const rotX = -normY * maxTilt;
        const rotY = normX * maxTilt;

        card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        card.style.setProperty("--mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty("--mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);

        const glarePercentX = (x / rect.width) * 100;
        const glarePercentY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glarePercentX.toFixed(1)}% ${glarePercentY.toFixed(1)}%, rgba(255, 255, 255, 0.08) 0%, rgba(52, 211, 153, 0.08) 38%, rgba(0, 0, 0, 0) 68%)`;
      },
      { passive: true }
    );

    card.addEventListener("mouseleave", () => {
      isHovering = false;
      card.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease";
      card.style.transform = "";
      glare.style.opacity = "0";
    });
  }

  function attachAll() {
    cardSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach(applyTiltToElement);
    });
  }

  attachAll();

  const observer = new MutationObserver(attachAll);
  const mainContainer = document.querySelector("main") || document.body;
  observer.observe(mainContainer, { childList: true, subtree: true });
}

// --- FILE: js/boot.js ---
/**
 * RAGHVENDRA.OS — Ember & Emerald Forge Loading Sequence
 * Inspired by ThreeUI's Ashen Ember preloader, upgraded with dual orbital rings,
 * rising ember sparks, smooth stage telemetry, and instant reduced-motion bypass.
 */

function initBootSequence() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.dispatchEvent(new CustomEvent("portfolio:boot-complete"));
    return;
  }
  playBootLoader(false);
}

let activeBootRaf = null;
let activeFinishTimeout = null;
let activeHideTimeout = null;

function playBootLoader(isManualReplay = true) {
  if (activeBootRaf) {
    cancelAnimationFrame(activeBootRaf);
    activeBootRaf = null;
  }
  if (activeFinishTimeout) {
    clearTimeout(activeFinishTimeout);
    activeFinishTimeout = null;
  }
  if (activeHideTimeout) {
    clearTimeout(activeHideTimeout);
    activeHideTimeout = null;
  }

  let bootScreen = document.getElementById("boot-screen");
  if (!bootScreen) {
    bootScreen = document.createElement("div");
    bootScreen.id = "boot-screen";
    bootScreen.setAttribute("role", "progressbar");
    bootScreen.setAttribute("aria-label", "Loading Portfolio");
    bootScreen.setAttribute("aria-valuemin", "0");
    bootScreen.setAttribute("aria-valuemax", "100");
    bootScreen.setAttribute("aria-valuenow", "0");
    document.body.appendChild(bootScreen);
  }

  // Generate 12 rising ember sparks with varied trajectories & timings
  const sparksHtml = Array.from({ length: 12 }, (_, i) => {
    const dx = ((i % 2 === 0 ? 1 : -1) * (6 + (i * 5) % 22)).toFixed(0);
    const delay = ((i * 0.21) % 2.4).toFixed(2);
    const dur = (1.9 + (i % 4) * 0.38).toFixed(2);
    const isEmerald = i % 3 === 0 ? "spark-emerald" : "";
    return `<i class="${isEmerald}" style="--dx:${dx}px; --delay:${delay}s; --dur:${dur}s;"></i>`;
  }).join("");

  bootScreen.innerHTML = `
    <div class="ember-loader-shell">
      <div class="ember-orbit-stage" aria-hidden="true">
        <span class="ember-ring ring-outer"></span>
        <span class="ember-ring ring-inner"></span>
        <div class="ember-core">
          <b></b>
          ${sparksHtml}
        </div>
      </div>

      <div class="ember-loader-eyebrow font-mono">RAGHVENDRA.OS // PORTFOLIO</div>
      <div class="ember-loader-title">Raghvendra Pratap Singh</div>
      <div class="ember-loader-subtitle font-mono">Student • Frontend Developer • Software Engineer</div>

      <div class="ember-bar-track" aria-hidden="true">
        <span class="ember-bar-fill" id="boot-progress-bar"></span>
      </div>

      <div class="ember-loader-meta font-mono">
        <span id="boot-stage-text">Gathering embers...</span>
        <span id="boot-progress-text" class="ember-pct">0%</span>
      </div>

      <button class="boot-skip-btn" id="boot-skip-btn" type="button">SKIP [ESC]</button>
    </div>
  `;

  bootScreen.classList.remove("boot-done");
  bootScreen.style.display = "flex";
  bootScreen.style.opacity = "";
  bootScreen.style.visibility = "";
  bootScreen.style.pointerEvents = "";

  const progressBar = document.getElementById("boot-progress-bar");
  const progressText = document.getElementById("boot-progress-text");
  const stageText = document.getElementById("boot-stage-text");
  const skipBtn = document.getElementById("boot-skip-btn");

  const stages = [
    { threshold: 0, text: "Gathering embers..." },
    { threshold: 28, text: "Igniting WebGL & 3D core..." },
    { threshold: 62, text: "Hydrating projects & skills..." },
    { threshold: 90, text: "Entering digital forge..." },
    { threshold: 100, text: "Ready." }
  ];

  let isFinished = false;
  const durationMs = isManualReplay ? 1500 : 1250;
  const startTime = performance.now();

  function handleKeydown(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finishBoot();
    }
  }

  function finishBoot() {
    if (isFinished) return;
    isFinished = true;

    window.removeEventListener("keydown", handleKeydown);
    if (activeBootRaf) {
      cancelAnimationFrame(activeBootRaf);
      activeBootRaf = null;
    }
    if (activeFinishTimeout) {
      clearTimeout(activeFinishTimeout);
      activeFinishTimeout = null;
    }

    if (progressBar) progressBar.style.transform = "scaleX(1)";
    if (progressText) progressText.textContent = "100%";
    if (stageText) stageText.textContent = "Ready.";
    bootScreen.setAttribute("aria-valuenow", "100");

    soundFx.playBoot();
    bootScreen.classList.add("boot-done");
    window.dispatchEvent(new CustomEvent("portfolio:boot-complete"));

    activeHideTimeout = setTimeout(() => {
      if (bootScreen && isFinished) {
        bootScreen.style.display = "none";
      }
      activeHideTimeout = null;
    }, 650);
  }

  if (skipBtn) {
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      finishBoot();
    };
  }

  bootScreen.onclick = () => finishBoot();
  window.addEventListener("keydown", handleKeydown);

  function tick(now) {
    if (isFinished) return;
    const elapsed = now - startTime;
    const rawT = Math.min(1, elapsed / durationMs);
    // Smooth ease-out curve for organic loading progression
    const eased = 1 - Math.pow(1 - rawT, 2.3);
    const pct = Math.min(100, Math.round(eased * 100));

    if (progressBar) progressBar.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
    if (progressText) progressText.textContent = `${pct}%`;
    bootScreen.setAttribute("aria-valuenow", String(pct));

    if (stageText) {
      let currentLabel = stages[0].text;
      for (const s of stages) {
        if (pct >= s.threshold) currentLabel = s.text;
      }
      if (stageText.textContent !== currentLabel) {
        stageText.textContent = currentLabel;
      }
    }

    if (rawT < 1) {
      activeBootRaf = requestAnimationFrame(tick);
    } else {
      activeFinishTimeout = setTimeout(finishBoot, 180);
    }
  }

  activeBootRaf = requestAnimationFrame(tick);
}

window.replayBootAnimation = () => playBootLoader(true);

// --- FILE: js/kinetic-text.js ---
/**
 * Kinetic Split-Text & Inline Geometric Motif Animator
 * Preserves whole words (.kt-word) so words never break mid-word, while animating
 * each character (.kt-char) and inline geometric SVG shape (.kt-shape) in sequence.
 */

function initKineticText() {
  const targets = document.querySelectorAll("[data-kinetic-text]");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  targets.forEach((root) => {
    const items = [];

    function walkAndSplit(node, wrapperClass = "") {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = (node.textContent || "").replace(/[\r\n]+/g, " ");
        const tokens = text.split(/( +)/);
        const frag = document.createDocumentFragment();

        for (const token of tokens) {
          if (!token) continue;
          if (/^ +$/.test(token)) {
            frag.appendChild(document.createTextNode(" "));
            continue;
          }

          // Wrap each word in .kt-word so line breaks only happen between words
          const wordSpan = document.createElement("span");
          wordSpan.className = "kt-word";
          for (const ch of token) {
            const charSpan = document.createElement("span");
            charSpan.className = wrapperClass ? `kt-char ${wrapperClass}` : "kt-char";
            charSpan.textContent = ch;
            if (prefersReducedMotion) {
              charSpan.classList.add("is-in");
            }
            wordSpan.appendChild(charSpan);
            items.push({ el: charSpan, type: "char" });
          }
          frag.appendChild(wordSpan);
        }
        node.parentNode.replaceChild(frag, node);
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.classList.contains("kt-shape")) {
          if (prefersReducedMotion) {
            node.classList.add("is-in");
          }
          items.push({ el: node, type: "shape" });
          return;
        }
        const nextClass = node.classList.contains("gradient-text")
          ? `${wrapperClass} gradient-char`.trim()
          : wrapperClass;
        const children = Array.from(node.childNodes);
        children.forEach((child) => walkAndSplit(child, nextClass));
      }
    }

    Array.from(root.childNodes).forEach((child) => walkAndSplit(child));

    if (prefersReducedMotion) return;

    let delayMs = 40;
    items.forEach((item) => {
      item.el.style.transitionDelay = `${delayMs}ms`;
      delayMs += item.type === "shape" ? 52 : 22;
    });

    function playReveal() {
      items.forEach((item) => item.el.classList.remove("is-in"));
      void root.offsetWidth;
      requestAnimationFrame(() => {
        items.forEach((item) => item.el.classList.add("is-in"));
      });
    }

    window.addEventListener("portfolio:boot-complete", playReveal);

    const bootScreen = document.getElementById("boot-screen");
    if (!bootScreen || bootScreen.classList.contains("boot-done") || bootScreen.style.display === "none") {
      setTimeout(playReveal, 120);
    }
  });
}

// --- FILE: js/terminal.js ---
/**
 * Interactive Terminal & Code Inspector Subsystem
 * RAGHVENDRA.OS Terminal Engine
 */



function initTerminal() {
  const terminalHistory = document.getElementById("terminal-history");
  const terminalInput = document.getElementById("terminal-input");
  const quickChips = document.querySelectorAll(".cmd-chip");
  const tabBtns = document.querySelectorAll(".terminal-tab-btn");
  const tabContents = document.querySelectorAll(".terminal-tab-content");

  if (!terminalHistory || !terminalInput) return;

  const history = [];
  let historyIndex = -1;
  let draftInput = "";

  // Initial greeting message in terminal
  appendOutput(`
<span class="cmd-cyan">RAGHVENDRA.OS Shell [v2.6.4-prod]</span>
(c) 2026 Raghvendra. All systems operational.

Type <span class="cmd-cyan">'help'</span> to see available commands or click quick chips below.
`, false);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      terminalHistory.scrollTop = terminalHistory.scrollHeight;
    });
  }

  // Command executor
  function executeCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    soundFx.playKey();

    // Add to history
    history.push(trimmed);
    historyIndex = history.length;
    draftInput = "";

    // Print command line
    const promptDisplay = window.innerWidth <= 480 ? "r@dev:~$" : `${profileData.handle}:~$`;
    const cmdLine = document.createElement("div");
    cmdLine.className = "terminal-line";
    cmdLine.innerHTML = `<span class="terminal-prompt">${promptDisplay}</span> <span class="cmd-highlight">${escapeHtml(trimmed)}</span>`;
    terminalHistory.appendChild(cmdLine);

    const lower = trimmed.toLowerCase();

    // Check clear
    if (lower === "clear" || lower === "cls") {
      terminalHistory.innerHTML = "";
      terminalInput.value = "";
      return;
    }

    let response = "";

    // Check exact command matches first (e.g. "sudo hire raghvendra", "cat resume")
    if (terminalCommands[lower]) {
      response = terminalCommands[lower].execute();
    } else {
      // Split command and arguments
      const parts = trimmed.split(" ");
      const mainCmd = parts[0].toLowerCase();
      const args = parts.slice(1).join(" ");

      if (terminalCommands[mainCmd]) {
        response = terminalCommands[mainCmd].execute(args);
      } else {
        response = `<span class="cmd-red">Command not recognized: '${escapeHtml(trimmed)}'. Type 'help' for available commands.</span>`;
      }
    }

    appendOutput(response, true);
    terminalInput.value = "";
    scrollToBottom();
  }

  function appendOutput(content, isCommand = true) {
    const outDiv = document.createElement("div");
    outDiv.className = "terminal-line";
    outDiv.innerHTML = content;
    terminalHistory.appendChild(outDiv);
    scrollToBottom();
  }

  function escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  // Keyboard navigation (Enter, Up, Down, Tab)
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      executeCommand(terminalInput.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        if (historyIndex === history.length) {
          draftInput = terminalInput.value;
        }
        if (historyIndex > 0) {
          historyIndex--;
          terminalInput.value = history[historyIndex];
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        terminalInput.value = history[historyIndex];
      } else if (historyIndex === history.length - 1) {
        historyIndex = history.length;
        terminalInput.value = draftInput;
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = terminalInput.value.trim().toLowerCase();
      if (current) {
        const matches = Object.keys(terminalCommands).filter((cmd) =>
          cmd.startsWith(current)
        );
        if (matches.length === 1) {
          terminalInput.value = matches[0];
        } else if (matches.length > 1) {
          appendOutput(`<span class="cmd-dim">${matches.join("   ")}</span>`, false);
        }
      }
    } else {
      soundFx.playKey();
    }
  });

  // Quick Chips Click
  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) {
        terminalInput.value = cmd;
        executeCommand(cmd);
        // Switch to terminal tab if not active
        const termTabBtn = document.querySelector('[data-tab="terminal"]');
        if (termTabBtn) termTabBtn.click();
      }
    });
  });

  // Tab Header Switching (3D Core vs engineer.py vs Terminal vs System)
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const targetContent = document.getElementById(`tab-content-${targetTab}`);
      if (targetContent) targetContent.classList.add("active");

      soundFx.playClick();
      if (targetTab === "terminal") {
        setTimeout(() => terminalInput.focus(), 50);
      }
    });
  });

  // Auto-focus terminal when clicking anywhere in terminal body
  const terminalCard = document.querySelector(".terminal-card");
  if (terminalCard) {
    terminalCard.addEventListener("click", (e) => {
      if (!e.target.closest("button") && !e.target.closest("a")) {
        const activeTab = document.querySelector(".terminal-tab-btn.active");
        if (activeTab && activeTab.getAttribute("data-tab") === "terminal") {
          terminalInput.focus();
        }
      }
    });
  }
}

// --- FILE: js/book-showcase.js ---
/**
 * ThreeUI BestsellersBookShowcase Runtime Controller
 * Mirrors LandingPageFrame.tsx + BestsellersBookShowcase props:
 *   headingFont="newsreader"
 *   bodyFont="geist"
 *   headingWeight="500"
 *   bodyWeight="400"
 *   primaryColor="#7ac290"
 *   headingSize={234}
 *   bodySize={18}
 *   headingLetterSpacing={-0.011}
 */

const URL_FRAME_SANDBOX =
  "allow-downloads allow-forms allow-modals allow-popups allow-same-origin allow-scripts";

const CONFIGURED_PROPS = {
  title: "Field Manuals — Tools for Thought",
  sourceUrl: "./landing-pages/bestsellers-book-showcase.html",
  headingFont: "newsreader",
  bodyFont: "geist",
  headingWeight: "500",
  bodyWeight: "400",
  primaryColor: "#7ac290",
  headingSize: 234,
  bodySize: 18,
  headingLetterSpacing: -0.011
};

function applyBookCustomization(iframe, cfg) {
  let doc;
  try {
    doc = iframe?.contentDocument;
  } catch {
    return;
  }
  if (!doc || !doc.head) return;

  if (!doc.getElementById("threeui-custom-fonts")) {
    const fontLink = doc.createElement("link");
    fontLink.id = "threeui-custom-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&display=swap";
    doc.head.appendChild(fontLink);
  }

  let styleEl = doc.getElementById("threeui-page-customization");
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = "threeui-page-customization";
    doc.head.appendChild(styleEl);
  }

  const headingFontCss = `"Newsreader", Georgia, serif`;
  const bodyFontCss = `"Geist", -apple-system, BlinkMacSystemFont, sans-serif`;

  styleEl.textContent = `
    :root {
      --pink: ${cfg.primaryColor};
      --pink-bright: #9dd8b0;
      --serif: ${headingFontCss};
    }

    body {
      font-family: ${bodyFontCss} !important;
      font-weight: ${cfg.bodyWeight} !important;
      font-size: ${cfg.bodySize}px !important;
    }

    .brand,
    .hero-word,
    .detail-title,
    .menu-link,
    .cover-title,
    .cover-kicker,
    .cover-subtitle,
    .doc-label,
    .open-badge {
      font-family: ${headingFontCss} !important;
      font-weight: ${cfg.headingWeight} !important;
      letter-spacing: ${cfg.headingLetterSpacing}em !important;
    }

    .hero-word {
      font-size: clamp(112px, 16.5vw, ${cfg.headingSize}px) !important;
      color: ${cfg.primaryColor} !important;
    }

    .detail-description {
      font-size: clamp(15px, 1.25vw, ${cfg.bodySize}px) !important;
      font-weight: ${cfg.bodyWeight} !important;
    }

    .detail-scroll {
      max-height: max(180px, calc(100svh - 425px)) !important;
    }

    @media (max-width: 900px) {
      .hero-word {
        font-size: clamp(92px, 24vw, 172px) !important;
      }
    }
  `;
}

function initBookShowcase() {
  const frame = document.getElementById("book-showcase-frame");
  const statusPill = document.getElementById("book-state-pill");
  const expandBtn = document.getElementById("book-expand-btn");
  const shell = document.getElementById("hero-book-showcase");
  if (!frame) return;

  const host = document.createElement("div");
  host.className = "threeui-background landing-page-frame";
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    background: "#080808",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  const iframe = document.createElement("iframe");
  iframe.title = CONFIGURED_PROPS.title;
  iframe.src = CONFIGURED_PROPS.sourceUrl;
  iframe.setAttribute("sandbox", URL_FRAME_SANDBOX);
  iframe.loading = "eager";
  Object.assign(iframe.style, {
    position: "absolute",
    inset: "0",
    display: "block",
    width: "100%",
    height: "100%",
    border: "0",
    background: "#080808",
    opacity: "1",
    pointerEvents: "auto"
  });

  iframe.addEventListener("load", () => {
    applyBookCustomization(iframe, CONFIGURED_PROPS);
    host.dataset.state = "ready";
    if (statusPill) {
      statusPill.textContent = "INTERACTIVE";
      statusPill.className = "shader-state-pill font-mono state-ready";
    }
  });

  host.appendChild(iframe);

  if (expandBtn && shell) {
    expandBtn.addEventListener("click", () => {
      const expanded = shell.classList.toggle("is-expanded");
      expandBtn.textContent = expanded ? "Exit Full View" : "Expand Library";
      document.body.style.overflow = expanded ? "hidden" : "";
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && shell.classList.contains("is-expanded")) {
        // Let inner iframe handle modal/menu Escape first unless user clicks Exit or container is expanded
        shell.classList.remove("is-expanded");
        expandBtn.textContent = "Expand Library";
        document.body.style.overflow = "";
      }
    });
  }
}

// --- FILE: js/skills.js ---
/**
 * Skills Visualizer & Category Filter Subsystem
 * RAGHVENDRA.OS Skills Engine
 */


const SKILL_ICONS = {
  python: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-2.5 0-4.5 1-4.5 3v2.5h4.5v1H6c-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4h2v-2.5c0-1.8 1.5-3 3.5-3h4c1.5 0 2.5-1 2.5-2.5V5c0-2-2-3-6-3z"></path><path d="M12 22c2.5 0 4.5-1 4.5-3v-2.5H12v-1h6c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4h-2v2.5c0 1.8-1.5 3-3.5 3h-4c-1.5 0-2.5 1-2.5 2.5V19c0 2 2 3 6 3z"></path></svg>`,
  java: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line></svg>`,
  html: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  css: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>`,
  javascript: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  database: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>`,
  git: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  problem: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
};

function initSkills() {
  const container = document.getElementById("skills-container");
  const filterBar = document.getElementById("skills-filter-bar");
  if (!container || !filterBar) return;

  filterBar.innerHTML = skillCategories
    .map(
      (cat, i) => `
      <button class="filter-btn ${i === 0 ? "active" : ""}" data-category="${cat.id}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
        ${cat.label}
      </button>
    `
    )
    .join("");

  function renderSkills(category = "all") {
    const filtered =
      category === "all"
        ? skillsData
        : skillsData.filter((s) => s.category === category);

    container.innerHTML = filtered
      .map((skill, index) => {
        let dotsHtml = "";
        for (let i = 1; i <= skill.maxLevel; i++) {
          dotsHtml += `<div class="dot-unit" data-fill="${i <= skill.level ? "true" : "false"}"></div>`;
        }

        const tagsHtml = skill.tags
          .map((t) => `<span class="skill-pill">${t}</span>`)
          .join("");

        const iconSvg = SKILL_ICONS[skill.icon] || SKILL_ICONS.html;

        return `
        <div class="skill-card ${skill.featured ? "skill-featured" : ""} reveal" style="transition-delay: ${index * 0.04}s">
          <div class="card-shine"></div>
          ${skill.featured ? `<span class="skill-featured-badge">${skill.featuredLabel || "Featured"}</span>` : ""}
          <div class="skill-header">
            <div class="skill-title-group">
              <div class="skill-icon-wrap" aria-hidden="true">${iconSvg}</div>
              <div>
                <h3 class="skill-name">${skill.name}</h3>
                <span class="skill-cat-label">${skill.category.toUpperCase()}</span>
              </div>
            </div>
            <span class="skill-status-tag">${skill.status}</span>
          </div>

          <div class="skill-dots-row">
            <div class="skill-indicator-dots" data-level="${skill.level}" aria-label="${skill.name} proficiency ${skill.level} out of ${skill.maxLevel}">
              ${dotsHtml}
            </div>
            <span class="skill-level-num">${skill.level}/${skill.maxLevel}</span>
          </div>

          <p class="skill-desc">${skill.description}</p>

          <div class="skill-tag-pills">
            ${tagsHtml}
          </div>
        </div>
      `;
      })
      .join("");

    animateSkillDots();
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    soundFx.playClick();
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    renderSkills(btn.getAttribute("data-category"));
  });

  function animateSkillDots() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerCardAnimation(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
    );

    function triggerCardAnimation(card) {
      card.classList.add("revealed");
      const dots = card.querySelectorAll(".dot-unit[data-fill='true']");
      dots.forEach((dot, idx) => {
        setTimeout(() => {
          dot.classList.add("filled");
        }, 60 + idx * 40);
      });
    }

    document.querySelectorAll(".skill-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        triggerCardAnimation(card);
      } else {
        observer.observe(card);
      }
    });
  }

  renderSkills("all");
}

// --- FILE: js/projects.js ---
/**
 * Projects Section & Case-Study Modal Controller
 * RAGHVENDRA.OS Projects Engine
 */


function initProjects() {
  const container = document.getElementById("projects-container");
  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalContent = document.getElementById("project-modal-body");
  const modalTitle = document.getElementById("project-modal-title");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalFooter = document.getElementById("project-modal-footer");

  if (!container) return;

  function renderProjects() {
    container.innerHTML = projectsData
      .map((proj, index) => {
        const techTags = proj.technologies
          .map((t) => `<span class="p-tech-tag">${t}</span>`)
          .join("");

        let visualContent = "";
        if (proj.image) {
          visualContent = `
            <img src="${proj.image}" alt="${proj.title} preview" loading="lazy" />
            <div class="project-img-overlay" aria-hidden="true"></div>
            <span class="project-visual-chip">${proj.category}</span>
          `;
        } else {
          visualContent = `
            <div class="project-lab-preview">
              <span class="font-mono text-cyan" style="font-size: 1rem; font-weight: 700; letter-spacing: 0.08em;">// ACTIVE_LAB</span>
              <span class="font-mono text-muted" style="font-size: 0.72rem;">Python • Full-Stack • Databases</span>
            </div>
            <span class="project-visual-chip">${proj.category}</span>
          `;
        }

        return `
        <article class="project-card reveal delay-${(index % 3) + 1}" data-id="${proj.id}">
          <div class="card-shine"></div>

          <div class="project-card-visual">
            ${visualContent}
          </div>

          <div class="project-meta-bar">
            <span class="project-badge">${proj.badge}</span>
            <span class="project-status-dot">${proj.status}</span>
          </div>

          <h3 class="project-title">${proj.title}</h3>
          <p class="project-tagline">${proj.tagline}</p>

          <div class="project-tech-tags">
            ${techTags}
          </div>

          <div class="project-actions">
            <button class="btn btn-cyber btn-sm open-modal-trigger" data-id="${proj.id}" type="button">
              <span>Case Study</span>
              <span class="font-mono arrow-glide">→</span>
            </button>

            ${
              proj.links.github
                ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <span>GitHub</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }

            ${
              proj.links.demo
                ? `<a href="${proj.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    <span>Live Demo</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }
          </div>
        </article>
      `;
      })
      .join("");

    bindModalTriggers();
  }

  function openModal(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project || !modalOverlay) return;

    soundFx.playClick();

    modalTitle.innerHTML = `
      <span class="font-mono text-cyan" style="font-size: 0.9rem;">[CASE STUDY]</span>
      <span>${project.title}</span>
    `;

    const m = project.modalData;
    const archItems = m.architecture.map((item) => `<li>${item}</li>`).join("");
    const challengeItems = m.challenges.map((item) => `<li>${item}</li>`).join("");
    const techBadges = project.technologies
      .map((t) => `<span class="p-tech-tag">${t}</span>`)
      .join(" ");

    modalContent.innerHTML = `
      ${
        project.image
          ? `<div style="max-height: 240px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-subtle);">
               <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" />
             </div>`
          : ""
      }

      <div>
        <div class="modal-section-title">01 // OVERVIEW</div>
        <p class="modal-text">${m.overview}</p>
      </div>

      <div class="modal-ps-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 1rem;">
        <div style="background: rgba(8, 11, 18, 0.55); padding: 1.15rem; border-radius: 10px; border: 1px solid rgba(251, 113, 133, 0.2);">
          <div class="modal-section-title" style="color: var(--accent-red);">02 // PROBLEM</div>
          <p class="modal-text">${m.problem}</p>
        </div>
        <div style="background: rgba(8, 11, 18, 0.55); padding: 1.15rem; border-radius: 10px; border: 1px solid rgba(163, 255, 203, 0.22);">
          <div class="modal-section-title" style="color: var(--accent-highlight);">03 // SOLUTION</div>
          <p class="modal-text">${m.solution}</p>
        </div>
      </div>

      <div>
        <div class="modal-section-title">04 // ARCHITECTURE &amp; MODULES</div>
        <ul class="modal-list">${archItems}</ul>
      </div>

      <div>
        <div class="modal-section-title">05 // MY ROLE</div>
        <p class="modal-text">${m.myRole}</p>
      </div>

      <div>
        <div class="modal-section-title">06 // CHALLENGES &amp; LEARNINGS</div>
        <ul class="modal-list">${challengeItems}</ul>
        <p class="modal-text" style="margin-top: 0.75rem; color: var(--accent-cyan);"><strong>Key Takeaway:</strong> ${m.learnings}</p>
      </div>

      <div>
        <div class="modal-section-title">07 // TECHNOLOGIES</div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 0.45rem;">${techBadges}</div>
      </div>
    `;

    modalFooter.innerHTML = `
      <span class="font-mono text-muted" style="font-size: 0.78rem;">Category: ${project.category}</span>
      <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
        ${
          project.links.demo
            ? `<a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <span>Live Demo</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        ${
          project.links.github
            ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
                <span>GitHub</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        <button class="btn btn-outline btn-sm close-modal-btn" type="button">Close</button>
      </div>
    `;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    const footerClose = modalFooter.querySelector(".close-modal-btn");
    if (footerClose) {
      footerClose.addEventListener("click", closeModal);
    }
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    soundFx.playClick();
  }

  function bindModalTriggers() {
    document.querySelectorAll(".open-modal-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.getAttribute("data-id"));
      });
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest("a") && !e.target.closest("button")) {
          openModal(card.getAttribute("data-id"));
        }
      });
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  renderProjects();
}

// --- FILE: js/holo-card.js ---
/**
 * ThreeUI DarkSoulsHoloCard Runtime Controller (Vanilla ES6+ mirror of DarkSoulsHoloCard.tsx)
 * Variant: "ashen-one" (The Ashen One)
 * Canonical source: ./landing-pages/dark-souls-holo-card.html
 */

const DARK_SOULS_HOLO_CARD_VARIANTS = ["ashen-one", "cindermane"];

const DARK_SOULS_DOCUMENTS = {
  "ashen-one": "./landing-pages/dark-souls-holo-card.html",
  cindermane: "./landing-pages/dark-souls-holo-card-cindermane.html"
};

const DARK_SOULS_TITLES = {
  "ashen-one": "Dark Souls Holo Card — The Ashen One",
  cindermane: "Dark Souls Holo Card — Cindermane"
};

function initHoloCard({ variant = "ashen-one" } = {}) {
  const frame = document.getElementById("holo-shader-frame");
  const statusPill = document.getElementById("holo-state-pill");
  const replayBtn = document.getElementById("holo-replay-btn");
  if (!frame) return;

  const safeVariant = DARK_SOULS_HOLO_CARD_VARIANTS.includes(variant) ? variant : "ashen-one";

  const host = document.createElement("div");
  host.className = "threeui-background dark-souls-holo-card";
  host.setAttribute("role", "group");
  host.setAttribute("aria-label", "Interactive Dark Souls holographic card");
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    background: "#050404",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  let hostVisible = true;
  let documentVisible = typeof document === "undefined" || !document.hidden;
  let ready = false;
  let iframeEl = null;

  function syncState() {
    const mounted = hostVisible && documentVisible;
    const state = !mounted ? "paused" : ready ? "ready" : "loading";
    host.dataset.state = state;

    if (statusPill) {
      statusPill.textContent = state.toUpperCase();
      statusPill.className = `shader-state-pill font-mono state-${state}`;
    }

    if (mounted && !iframeEl) {
      mountIframe();
    } else if (!mounted && iframeEl) {
      iframeEl.remove();
      iframeEl = null;
      ready = false;
      host.dataset.state = "paused";
      if (statusPill) {
        statusPill.textContent = "PAUSED";
        statusPill.className = "shader-state-pill font-mono state-paused";
      }
    }
  }

  function mountIframe() {
    ready = false;
    host.dataset.state = "loading";
    if (statusPill) {
      statusPill.textContent = "LOADING";
      statusPill.className = "shader-state-pill font-mono state-loading";
    }

    const iframe = document.createElement("iframe");
    iframe.title = DARK_SOULS_TITLES[safeVariant];
    iframe.src = DARK_SOULS_DOCUMENTS[safeVariant];
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.loading = "eager";
    Object.assign(iframe.style, {
      position: "absolute",
      inset: "0",
      display: "block",
      width: "100%",
      height: "100%",
      border: "0",
      background: "#050404",
      opacity: "0",
      pointerEvents: "none",
      transition: "opacity 240ms ease-out"
    });

    iframe.addEventListener("load", () => {
      if (iframe !== iframeEl) return;
      ready = true;
      iframe.style.opacity = "1";
      iframe.style.pointerEvents = "auto";
      host.dataset.state = "ready";
      if (statusPill) {
        statusPill.textContent = "READY";
        statusPill.className = "shader-state-pill font-mono state-ready";
      }
    });

    iframeEl = iframe;
    host.appendChild(iframe);
  }

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      ([entry]) => {
        hostVisible = entry ? entry.isIntersecting : true;
        syncState();
      },
      { rootMargin: "80px" }
    );
    observer.observe(host);
  }

  document.addEventListener("visibilitychange", () => {
    documentVisible = !document.hidden;
    syncState();
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      if (iframeEl) {
        iframeEl.remove();
        iframeEl = null;
      }
      ready = false;
      hostVisible = true;
      mountIframe();
    });
  }

  syncState();
}

// --- FILE: js/bestseller-books.js ---
/**
 * ThreeUI BestsellerBooks Runtime Host (Vanilla ES6+ mirror of BestsellerBooks.tsx & BookAssetHost.tsx)
 * Source: ./3d-assets/books/bestsellers/preview.html
 */

function initBestsellerBooks({
  edition,
  controls = true,
  background = "dark",
  open = false
} = {}) {
  const frame = document.getElementById("bestseller-books-frame");
  const statusPill = document.getElementById("bestseller-books-pill");
  if (!frame) return;

  const kind = "bestsellers";
  const title = "Bestseller Books";
  const params = new URLSearchParams({
    controls: String(controls),
    background,
    open: String(open),
    ...(edition ? { edition } : {})
  });
  const src = `./3d-assets/books/${kind}/preview.html?${params.toString()}`;

  const host = document.createElement("div");
  host.className = "threeui-background book-asset";
  host.setAttribute("role", "group");
  host.setAttribute("aria-label", title);
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    overflow: "hidden",
    background:
      background === "transparent"
        ? "transparent"
        : background === "light"
          ? "#e5ded0"
          : "#1d1b1b",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  let visible = true;
  let awake = typeof document === "undefined" || !document.hidden;
  let state = "loading";
  let iframeEl = null;

  function updatePill(nextState) {
    if (!statusPill) return;
    statusPill.textContent = nextState.toUpperCase();
    statusPill.className = `shader-state-pill font-mono state-${nextState}`;
  }

  function syncMount() {
    const mounted = visible && awake;
    host.dataset.state = mounted ? state : "paused";
    updatePill(mounted ? state : "paused");

    if (mounted && !iframeEl) {
      state = "loading";
      host.dataset.state = "loading";
      updatePill("loading");

      const iframe = document.createElement("iframe");
      iframe.title = title;
      iframe.src = src;
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
      Object.assign(iframe.style, {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
        pointerEvents: "auto"
      });
      iframeEl = iframe;
      host.appendChild(iframe);
    } else if (!mounted && iframeEl) {
      iframeEl.remove();
      iframeEl = null;
      state = "loading";
    }
  }

  window.addEventListener("message", (event) => {
    if (
      iframeEl &&
      event.source === iframeEl.contentWindow &&
      event.data?.type === "book-asset" &&
      event.data.kind === kind &&
      (event.data.state === "ready" || event.data.state === "error")
    ) {
      state = event.data.state;
      if (visible && awake) {
        host.dataset.state = state;
        updatePill(state);
      }
    }
  });

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry ? entry.isIntersecting : true;
        syncMount();
      },
      { rootMargin: "80px" }
    );
    observer.observe(host);
  }

  document.addEventListener("visibilitychange", () => {
    awake = !document.hidden;
    syncMount();
  });

  syncMount();
}

// --- FILE: js/github.js ---
/**
 * GitHub Showcase & Live Telemetry Subsystem
 * RAGHVENDRA.OS GitHub Client
 */

function initGithub() {
  const container = document.getElementById("github-container");
  if (!container) return;

  const username = "raghvendra-13";
  const profileUrl = profileData.links.github;

  container.innerHTML = `
    <div class="github-card reveal">
      <div class="github-profile-header">
        <div class="gh-user-info">
          <div class="gh-avatar-placeholder" id="gh-avatar">
            <span class="font-mono">RP</span>
          </div>
          <div>
            <div class="gh-name" id="gh-name">${profileData.name}</div>
            <div class="gh-handle" id="gh-handle">@${username}</div>
            <p class="text-muted" style="font-size: 0.88rem; margin-top: 0.25rem;" id="gh-bio">
              ${profileData.bio}
            </p>
          </div>
        </div>

        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
          <span>View GitHub Profile</span>
          <span class="font-mono">↗</span>
        </a>
      </div>

      <div class="gh-stats-row" id="gh-stats-row"></div>

      <div class="gh-activity-container">
        <div class="gh-matrix-title">
          <span>OPEN-SOURCE &amp; VERSION CONTROL MATRIX</span>
          <span class="text-cyan font-mono" style="font-size: 0.7rem;">● @${username}</span>
        </div>

        <div class="gh-activity-grid" id="gh-activity-grid"></div>
      </div>
    </div>
  `;

  const matrixGrid = document.getElementById("gh-activity-grid");
  if (matrixGrid) {
    let cellsHtml = "";
    const totalCells = 28 * 7;
    for (let i = 0; i < totalCells; i++) {
      const rand = (Math.sin(i * 999 + 42) + 1) / 2;
      let level = "";
      if (rand > 0.85) level = "lvl-3";
      else if (rand > 0.65) level = "lvl-2";
      else if (rand > 0.4) level = "lvl-1";

      cellsHtml += `<div class="gh-cell ${level}"></div>`;
    }
    matrixGrid.innerHTML = cellsHtml;
  }

  // Live GitHub API hydration with silent graceful fallback
  fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API unavailable");
      return res.json();
    })
    .then((data) => {
      if (data && data.avatar_url) {
        const avatarEl = document.getElementById("gh-avatar");
        if (avatarEl) {
          avatarEl.innerHTML = `<img src="${data.avatar_url}" alt="${username}" style="width: 100%; height: 100%; object-fit: cover;" />`;
        }
      }
      if (data && data.bio) {
        const bioEl = document.getElementById("gh-bio");
        if (bioEl) bioEl.textContent = data.bio;
      }
      const statsEl = document.getElementById("gh-stats-row");
      if (statsEl && typeof data.public_repos === "number") {
        statsEl.innerHTML = `
          <span class="gh-stat-pill">Public Repos: <strong class="text-primary">${data.public_repos}</strong></span>
          <span class="gh-stat-pill">Followers: <strong class="text-primary">${data.followers ?? 0}</strong></span>
          <span class="gh-stat-pill">Following: <strong class="text-primary">${data.following ?? 0}</strong></span>
        `;
      }
    })
    .catch(() => {
      // Silent fallback when offline or rate-limited
    });
}

// --- FILE: js/navigation.js ---
/**
 * Navigation, Scroll-Spy, Sliding Pill & Mobile Drawer Subsystem
 * RAGHVENDRA.OS Navigation Engine
 */

function initNavigation() {
  const wrapper = document.getElementById("navbar-wrapper");
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const activePill = document.getElementById("nav-active-pill");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("nav-hamburger");
  const navMenu = document.getElementById("nav-menu");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");

  if (!navbar) return;

  function moveActivePill(activeLink) {
    if (!activePill || !activeLink || window.innerWidth <= 768) return;
    const menuRect = navMenu.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const offsetLeft = linkRect.left - menuRect.left;
    activePill.style.width = `${linkRect.width}px`;
    activePill.style.transform = `translate3d(${offsetLeft - 3}px, 0, 0)`;
    activePill.style.opacity = "1";
  }

  function updateNavbarScrollState() {
    if (!wrapper) return;
    if (window.scrollY > 24) {
      wrapper.classList.add("scrolled");
    } else {
      wrapper.classList.remove("scrolled");
    }
  }

  // Scroll-Spy for active link tracking
  function updateActiveSection() {
    updateNavbarScrollState();

    const scrollY = window.scrollY + 180;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const isAtBottom = window.scrollY + windowHeight >= docHeight - 60;

    let currentSectionId = "hero";

    if (isAtBottom) {
      currentSectionId = "contact";
    } else {
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute("id");
        }
      });
    }

    let matchedLink = null;
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentSectionId}`) {
        link.classList.add("active");
        matchedLink = link;
      } else {
        link.classList.remove("active");
      }
    });

    if (matchedLink) {
      moveActivePill(matchedLink);
    }
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      updateActiveSection();
      if (window.innerWidth > 768 && navMenu && navMenu.classList.contains("mobile-open")) {
        navMenu.classList.remove("mobile-open");
        if (hamburger) {
          hamburger.classList.remove("is-open");
          hamburger.setAttribute("aria-expanded", "false");
        }
      }
    },
    { passive: true }
  );

  // Position pill accurately once fonts finish loading
  requestAnimationFrame(updateActiveSection);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateActiveSection);
  }

  // Smooth scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#" || targetId === "#resume-placeholder") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        soundFx.playClick();
        targetEl.scrollIntoView({ behavior: "smooth" });
        if (navMenu && navMenu.classList.contains("mobile-open")) {
          navMenu.classList.remove("mobile-open");
          if (hamburger) {
            hamburger.classList.remove("is-open");
            hamburger.setAttribute("aria-expanded", "false");
          }
        }
      }
    });
  });

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      soundFx.playClick();
      const isOpen = navMenu.classList.toggle("mobile-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove("mobile-open");
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Sound Toggle Button
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const enabled = soundFx.toggle();
      soundToggleBtn.innerHTML = enabled
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;
      soundToggleBtn.style.color = enabled ? "var(--accent-cyan)" : "";
      soundToggleBtn.setAttribute("title", enabled ? "Audio Effects: ON" : "Audio Effects: OFF");
    });
  }

  // Reboot OS Button (Optional Easter Egg)
  const rebootBtn = document.getElementById("reboot-nav-btn");
  if (rebootBtn) {
    rebootBtn.addEventListener("click", () => {
      soundFx.playClick();
      if (window.replayBootAnimation) {
        window.replayBootAnimation();
      }
    });
  }
}

// --- FILE: js/main.js ---
/**
 * Application Entry & Orchestrator
 * RAGHVENDRA.OS Main Subsystem
 */


















window.__sessionStartTime = Date.now();

async function initApp() {
  initFlowFieldBackground({
    variant: "flow-field",
    speed: 1.0,
    size: 1.0,
    length: 1.0,
    density: 1.0,
    opacity: 1.0,
    hue: 0,
    saturation: 1.0,
    brightness: 1.0
  }).then((ok) => {
    if (!ok) initBackground({ matrixOnly: false });
  });
  initBackground({ matrixOnly: true });
  initCustomCursor();
  init3DScene();
  init3DCardTilt();
  initBootSequence();

  initNavigation();
  initKineticText();
  initTerminal();
  initBookShowcase();
  initSkills();
  initProjects();
  initHoloCard({ variant: "ashen-one" });
  initBestsellerBooks();
  initGithub();

  renderProfileBindings();
  initScrollReveals();
  initTimelineProgress();
  initTelemetryClock();
  initVisitorTelemetry();
  setupCopyEmail();
  setupCodeSnippetCopy();
  setupResumeLinks();
  initContactTransmission();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

// Toast Notification Helper
function showToast(message) {
  const toast = document.getElementById("copy-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.__timer);
  toast.__timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Staggered Scroll Reveal Observer
function initScrollReveals() {
  const revealElements = document.querySelectorAll(".reveal:not(.skill-card)");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("revealed");
    } else {
      observer.observe(el);
    }
  });
}

// Scroll-driven vertical timeline connecting line animation
function initTimelineProgress() {
  const wrapper = document.getElementById("experience-timeline-wrapper");
  const progressLine = document.getElementById("timeline-progress-line");
  if (!wrapper || !progressLine) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    progressLine.style.height = "100%";
    return;
  }

  function updateLine() {
    const rect = wrapper.getBoundingClientRect();
    const viewportTrigger = window.innerHeight * 0.72;
    const total = rect.height;
    if (total <= 0) return;

    const progressed = Math.max(0, Math.min(total, viewportTrigger - rect.top));
    const pct = (progressed / total) * 100;
    progressLine.style.height = `${pct.toFixed(1)}%`;
  }

  window.addEventListener("scroll", updateLine, { passive: true });
  window.addEventListener("resize", updateLine, { passive: true });
  updateLine();
}

// Live Local Clock & Uptime Counter in Footer
function initTelemetryClock() {
  const clockEl = document.getElementById("telemetry-clock");
  const uptimeEl = document.getElementById("telemetry-uptime");

  function update() {
    const now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    if (uptimeEl) {
      const elapsedSec = Math.floor((Date.now() - window.__sessionStartTime) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      uptimeEl.textContent = `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
    }
  }

  update();
  setInterval(update, 1000);
}

// Copy Email with Toast Feedback
function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    soundFx.playClick();
    const email = profileData.links.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email} to clipboard`))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  });
}

// Copy engineer.py snippet button
function setupCodeSnippetCopy() {
  const btn = document.getElementById("copy-code-snippet-btn");
  const codeEl = document.getElementById("hero-code-block");
  if (!btn || !codeEl) return;

  btn.addEventListener("click", () => {
    soundFx.playClick();
    const cleanCode = codeEl.innerText.replace(/^\d{2}\s/gm, "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cleanCode).then(() => {
        btn.textContent = "Copied!";
        showToast("Copied engineer.py to clipboard");
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      });
    }
  });
}

// Graceful Resume link handler (works seamlessly once resume PDF URL is added in profile.js)
function setupResumeLinks() {
  const resumeLinks = [
    document.getElementById("hero-btn-resume"),
    document.getElementById("download-resume-btn")
  ].filter(Boolean);

  resumeLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      soundFx.playClick();
      const url = profileData.links.resumeUrl;
      if (!url || url === "#resume-placeholder") {
        e.preventDefault();
        showToast("Add your resume PDF path in data/profile.js (links.resumeUrl)");
      }
    });
  });
}

// Render dynamic profile, timeline, and footer bindings
function renderProfileBindings() {
  // Status panel rows
  const statusContainer = document.getElementById("status-panel-rows");
  if (statusContainer) {
    statusContainer.innerHTML = profileData.currentStatus
      .map(
        (s) => `
        <div class="status-row">
          <span class="status-label">
            <span class="text-cyan font-mono">●</span>
            ${s.label}
          </span>
          <span class="status-arrow">→</span>
          <span class="status-value">${s.value}</span>
        </div>
      `
      )
      .join("");
  }

  // Philosophy pillars
  const pillarsContainer = document.getElementById("about-pillars");
  if (pillarsContainer) {
    pillarsContainer.innerHTML = profileData.philosophy
      .map(
        (p) => `
        <div class="pillar-item">
          <div class="pillar-title font-mono text-cyan">${p.title}</div>
          <div class="pillar-desc">${p.desc}</div>
        </div>
      `
      )
      .join("");
  }

  // Experience & Achievements Timeline
  const timelineContainer = document.getElementById("timeline-container");
  if (timelineContainer && Array.isArray(profileData.timeline)) {
    timelineContainer.innerHTML = profileData.timeline
      .map((item, idx) => {
        const tagsHtml = (item.highlights || [])
          .map((tag) => `<span class="timeline-tag">${tag}</span>`)
          .join("");

        return `
          <div class="timeline-item ${item.featured ? "is-featured" : ""} reveal delay-${(idx % 4) + 1}">
            <div class="timeline-node" aria-hidden="true"></div>
            <div class="glass-card timeline-card">
              <div class="card-shine"></div>
              <div class="timeline-meta">
                <span class="timeline-type">${item.type}</span>
                <span class="timeline-period">${item.period}</span>
              </div>
              <h3 class="timeline-title">${item.title}</h3>
              <div class="timeline-org">${item.organization}</div>
              <p class="timeline-desc">${item.description}</p>
              <div class="timeline-tags">${tagsHtml}</div>
              ${
                item.isPlaceholder
                  ? `<div class="editable-hint font-mono">Editable milestone: update achievement title &amp; year in <code>data/profile.js</code>.</div>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Dynamic Links & Footer Year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closingEl = document.getElementById("footer-closing-statement");
  if (closingEl && profileData.footerQuote) {
    closingEl.textContent = profileData.footerQuote;
  }

  const emailDisplay = document.getElementById("contact-email-display");
  if (emailDisplay) {
    emailDisplay.textContent = profileData.links.email;
  }

  const linkTargets = [
    ["hero-btn-github", profileData.links.github],
    ["contact-btn-gh", profileData.links.github],
    ["footer-btn-github", profileData.links.github],
    ["hero-btn-linkedin", profileData.links.linkedin],
    ["contact-btn-linkedin", profileData.links.linkedin],
    ["footer-btn-linkedin", profileData.links.linkedin],
    ["hero-btn-resume", profileData.links.resumeUrl],
    ["download-resume-btn", profileData.links.resumeUrl],
    ["footer-btn-email", `mailto:${profileData.links.email}`]
  ];

  linkTargets.forEach(([id, href]) => {
    const el = document.getElementById(id);
    if (el && href) el.href = href;
  });
}

// Cloud Contact Transmission Form (Firebase Firestore + Demo Fallback)
function initContactTransmission() {
  const form = document.getElementById("transmission-form");
  const submitBtn = document.getElementById("tx-submit-btn");
  const badge = document.getElementById("tx-backend-badge");
  const hudStatusBadge = document.getElementById("tx-hud-status-badge");
  const feedbackBox = document.getElementById("hud-tx-feedback");
  const feedbackLog = document.getElementById("hud-tx-log");
  const feedbackStatus = document.getElementById("hud-tx-log-status");

  const status = getBackendStatus();
  if (badge) {
    badge.textContent = `BACKEND: ${status.mode}`;
  }
  if (hudStatusBadge && status.isConfigured) {
    hudStatusBadge.textContent = "FIREBASE LIVE";
    hudStatusBadge.classList.add("live");
  }

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    soundFx.playClick();

    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    if (feedbackBox) feedbackBox.style.display = "block";
    if (feedbackStatus) {
      feedbackStatus.textContent = "TRANSMITTING...";
      feedbackStatus.className = "text-cyan";
    }
    if (feedbackLog) {
      feedbackLog.innerHTML = `
        <div class="log-line text-cyan">&gt; [1/3] Validating message payload...</div>
        <div class="log-line text-cyan">&gt; [2/3] Connecting to transmission channel...</div>
      `;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector(".btn-tx-text");
      if (btnText) btnText.textContent = "Sending...";
    }

    try {
      const result = await sendTransmission({ name, email, subject, message });
      soundFx.playChime();

      if (feedbackStatus) {
        feedbackStatus.textContent = "DELIVERED [200 OK]";
        feedbackStatus.className = "log-success";
      }

      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-success">&gt; [3/3] Message confirmed! Packet ID: ${result.packetId}</div>
          <div class="log-line font-mono" style="opacity: 0.75; font-size: 0.72rem;">&gt; Timestamp: ${new Date(result.timestamp).toLocaleTimeString()}</div>
          ${
            result.mode === "DEMO_SIMULATION"
              ? `<div class="log-line log-warn" style="font-size: 0.72rem; margin-top: 4px;">&gt; ${result.note}</div>`
              : `<div class="log-line log-success" style="font-size: 0.72rem; margin-top: 4px;">&gt; Persisted to Google Cloud Firestore.</div>`
          }
        `;
      }

      setTimeout(() => {
        form.reset();
      }, 1800);
    } catch (err) {
      if (feedbackStatus) {
        feedbackStatus.textContent = "FAILED";
        feedbackStatus.className = "log-error";
      }
      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-error">&gt; [ERROR] ${err.message || "Failed to send message."}</div>
        `;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        const btnText = submitBtn.querySelector(".btn-tx-text");
        if (btnText) btnText.textContent = "Send Message";
      }
    }
  });
}

// Global Visitor Telemetry Counter in Footer
async function initVisitorTelemetry() {
  const visitsEl = document.getElementById("telemetry-visits");
  if (!visitsEl) return;

  try {
    const result = await recordVisitorPing();
    if (result && result.count) {
      visitsEl.textContent = `${result.count.toLocaleString()}`;
    }
  } catch {
    visitsEl.textContent = "ONLINE";
  }
}

})();
