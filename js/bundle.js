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
  name: "Raghvendra",
  shortName: "RAGHVENDRA",
  handle: "raghvendra@dev",
  title: "BCA Student • Frontend Developer • Aspiring Software Engineer",
  
  // Foundation bio
  bio: "I'm Raghvendra, a BCA student and aspiring software engineer who enjoys building things, solving problems, and continuously improving my coding skills.",
  
  // Extended about description
  aboutText: "Passionate BCA student and aspiring software developer with a strong foundation in core computer science concepts, object-oriented programming, and web development. Interested in building practical projects, improving problem-solving skills, and continuously learning new technologies.",
  
  headline: "I build. I solve. I keep learning.",
  supportingText: "Passionate BCA student and aspiring software developer focused on frontend development, programming, databases, and problem solving.",
  
  // Developer Status Panel
  currentStatus: [
    { label: "Learning", value: "Python", icon: "terminal" },
    { label: "Building", value: "Web Projects", icon: "cpu" },
    { label: "Improving", value: "Problem Solving", icon: "zap" },
    { label: "Goal", value: "Software Engineer", icon: "target" }
  ],

  // System HUD telemetry
  systemInfo: {
    osName: "RAGHVENDRA.OS",
    version: "v2.6.4",
    status: "BUILDING & LEARNING",
    role: "DEVELOPER",
    environment: "BCA / CS FOUNDATION",
    uptimeStart: new Date("2024-08-01T00:00:00") // Start of academic/dev journey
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
      desc: "Building functional, real-world web applications rather than just reading theory.",
      icon: "code"
    },
    {
      title: "Curiosity Driven",
      desc: "Exploring how computers, networks, and algorithms work under the hood.",
      icon: "compass"
    },
    {
      title: "Continuous Refinement",
      desc: "Iterating through code, fixing bugs, and learning through hands-on debugging.",
      icon: "refresh-cw"
    },
    {
      title: "Clean Problem Solving",
      desc: "Breaking down complex logic into clean, modular, and maintainable solutions.",
      icon: "check-circle"
    }
  ],

  // College-Level Achievement
  // EDITABLE: Replace placeholder values with your exact award details
  achievement: {
    category: "COLLEGE LEVEL AWARD",
    badge: "RECOGNITION",
    // EDITABLE: Replace with your exact achievement/award title
    title: "[Add exact achievement here]",
    recognition: "College Level",
    // EDITABLE: Replace with the year you received it
    year: "[Add year]",
    description: "Honored with a college-level recognition for technical excellence and dedicated project demonstration.",
    isPlaceholder: true
  },

  // Developer Humor & Status Snippets
  humorQuotes: [
    "STATUS: Building something... Probably.",
    "BUGS: They're features until proven otherwise.",
    "COFFEE: Optional. Debugging: Not optional.",
    "git commit -m 'Fixed it for real this time'"
  ]
};


// --- FILE: data/skills.js ---
/**
 * Skills & Technical Competencies Data Configuration
 * RAGHVENDRA.OS
 * 
 * Note: Levels are represented honestly as discrete indicators (out of 10)
 * reflecting active learning and practical application, not fake percentages.
 */
const skillCategories = [
  { id: "all", label: "All Modules", icon: "layers" },
  { id: "frontend", label: "Frontend", icon: "layout" },
  { id: "programming", label: "Programming", icon: "terminal" },
  { id: "systems", label: "Databases & Tools", icon: "database" }
];
const skillsData = [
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
 * Instructions: You can easily add or edit your projects here.
 * Detailed modal contents (Problem, Solution, Architecture, etc.)
 * are structured cleanly with editable placeholders.
 */
const projectsData = [
  {
    id: "sih-healthcare",
    title: "SIH Healthcare Application",
    subtitle: "Modern Healthcare Web Platform",
    tagline: "A web application designed around addressing modern healthcare challenges and workflows.",
    category: "Web Application",
    badge: "Smart India Hackathon / College Level",
    featured: true,
    status: "PROTOTYPE / ACADEMIC BUILD",
    
    // Core summary
    description: "A comprehensive web application conceptualized for healthcare accessibility, streamlined patient services, and digital medical assistance. Developed as part of an initiative addressing real-world healthcare workflow bottlenecks.",
    
    // Tech tags
    technologies: ["JavaScript", "HTML5", "CSS3", "Web APIs", "Database Systems"],
    
    // Metrics or Key Highlights (Honest & realistic, no fake stats)
    highlights: [
      { label: "Focus", value: "Healthcare Accessibility" },
      { label: "Architecture", value: "Modular Frontend & API Integration" },
      { label: "Scope", value: "College / Hackathon Initiative" }
    ],
    
    // Modal Deep-Dive Sections
    modalData: {
      overview: "The SIH Healthcare Application is a student-led initiative aimed at creating a modern, user-friendly digital portal for healthcare services. The project explores methods to simplify doctor-patient interactions, appointment coordination, and digital health records management.",
      
      // EDITABLE: Update with your exact problem statement if available
      problem: "[Editable] Traditional healthcare access often suffers from fragmented appointment scheduling, manual paper record keeping, and lack of real-time accessibility for patients in semi-urban or rural regions.",
      
      // EDITABLE: Update with your exact solution details
      solution: "[Editable] Designed a responsive web interface providing centralized access to medical resources, interactive scheduling modules, and structured health data visualization for both patients and healthcare providers.",
      
      architecture: [
        "Interactive and accessible UI built with responsive semantic layouts",
        "Client-side state management for fast form submissions and patient flows",
        "RESTful API integration points for database persistence and notification services",
        "Clean component separation for maintainability and future module expansions"
      ],
      
      myRole: "Frontend Developer & UI/Logic Architect: Responsible for structuring the web interface, implementing interactive user flows, and connecting frontend views with underlying data services.",
      
      challenges: [
        "Designing an intuitive user experience accessible to users with varying levels of tech literacy",
        "Structuring complex patient forms with real-time validation and error handling",
        "Maintaining responsive performance across different screen sizes and device constraints"
      ],
      
      learnings: "Deepened practical skills in asynchronous JavaScript, DOM manipulation, responsive CSS layouts, and understanding real-world software requirements under hackathon constraints."
    },
    
    // Links (Editable)
    links: {
      github: "https://github.com/raghvendra-13",
      demo: null // Set to live URL when deployed
    },
    
    image: "./assets/images/healthcare_preview.jpg",
    visualType: "healthcare" // Used by renderer for visual cyber graphic
  },
  
  {
    id: "spam-security-detection",
    title: "Spam & Security Detection System",
    subtitle: "Multi-Vector Threat & Content Analyzer",
    tagline: "A security-focused project exploring ways to identify spam and potentially harmful digital content.",
    category: "Security & Algorithms",
    badge: "Cybersecurity & Content Analysis",
    featured: true,
    status: "ALGORITHM EXPLORATION",
    
    // Core summary
    description: "A security-oriented project exploring algorithms and classification heuristics to identify spam emails, spam calls, and potentially harmful digital content before it reaches end users.",
    
    // Tech tags
    technologies: ["Python", "Algorithms", "Data Processing", "Security Heuristics", "Pattern Matching"],
    
    // Metrics or Key Highlights
    highlights: [
      { label: "Domain", value: "Threat & Spam Identification" },
      { label: "Coverage", value: "Email, Calls & Malicious Patterns" },
      { label: "Approach", value: "Rule-Based & Algorithmic Filtering" }
    ],
    
    // Modal Deep-Dive Sections
    modalData: {
      overview: "This project explores defensive computing techniques by analyzing text patterns, metadata indicators, and structural anomalies commonly found in fraudulent communications, phishing attempts, and unsolicited spam.",
      
      // EDITABLE: Update with your exact detection specifics
      problem: "[Editable] The surge in phishing emails, fraudulent SMS/calls, and disguised malicious links requires accessible, efficient detection mechanisms that can flag suspicious signatures accurately without high computational overhead.",
      
      // EDITABLE: Update with your exact methodology
      solution: "[Editable] Implemented multi-layered evaluation logic combining keyword frequency scoring, sender anomaly detection, and heuristic pattern filtering to categorize content as legitimate or suspicious.",
      
      architecture: [
        "Text normalization, tokenization, and regular expression extraction pipelines",
        "Heuristic scoring engine evaluating known spam indicators and malicious URL structures",
        "Modular detector architecture allowing separate evaluation of email headers, call patterns, and message bodies",
        "Extensible design prepared for machine learning model integration"
      ],
      
      myRole: "Developer & Algorithm Researcher: Researched spam patterns, implemented text analysis routines in Python, and developed evaluation logic for classification testing.",
      
      challenges: [
        "Handling edge cases where spam content mimics legitimate administrative communication",
        "Balancing detection sensitivity to minimize false positives",
        "Optimizing string processing algorithms for speedy evaluation"
      ],
      
      learnings: "Gained valuable experience in Python data structures, regular expressions, algorithm design, defensive security principles, and computational problem solving."
    },
    
    // Links (Editable)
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
    tagline: "Continuously prototyping new tools, web applications, and problem-solving experiments.",
    category: "Active Development",
    badge: "Incoming Project",
    featured: false,
    status: "IN PROGRESS",
    
    description: "An active slot for upcoming software engineering projects. Currently experimenting with full-stack web architectures, database design, and algorithmic problem solving.",
    
    technologies: ["Python", "JavaScript", "SQL", "Git", "REST APIs"],
    
    highlights: [
      { label: "Status", value: "Active Development" },
      { label: "Focus", value: "Full-Stack & Systems" },
      { label: "Target", value: "Open Source / Portfolio" }
    ],
    
    modalData: {
      overview: "This slot is reserved for Raghvendra's next major development project. As coursework and independent problem-solving projects progress, detailed architecture and live repositories will be populated here.",
      problem: "[Editable] Add your next project problem statement here.",
      solution: "[Editable] Add your solution details here.",
      architecture: [
        "[Editable] Architectural highlight 1",
        "[Editable] Architectural highlight 2"
      ],
      myRole: "[Editable] Describe your role and core contributions.",
      challenges: [
        "[Editable] Challenges encountered and how you solved them."
      ],
      learnings: "[Editable] Key takeaways and technical growth."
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
<span class="cmd-highlight">status</span>         → Real-time developer & system telemetry
<span class="cmd-highlight">github</span>         → Open Raghvendra's GitHub repository
<span class="cmd-highlight">contact</span>        → Get in touch & connect links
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
<span class="cmd-cyan">USER:</span> Raghvendra
<span class="cmd-cyan">ROLE:</span> BCA Student • Frontend Developer • Aspiring Software Engineer
<span class="cmd-cyan">LOCATION:</span> India
<span class="cmd-cyan">FOCUS:</span> Frontend Web Development, Python & Problem Solving`;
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
        output += `<span class="cmd-highlight">${pad(skill.name, 14)}</span>  <span class="cmd-cyan">${dots}</span>  <span class="cmd-dim">(${skill.level}/10 - ${skill.status})</span>\n`;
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

  status: {
    description: "Developer and OS status",
    usage: "status",
    execute: () => {
      return `
<span class="cmd-cyan">[ RAGHVENDRA.OS TELEMETRY ]</span>
● SYSTEM STATUS: ONLINE
● CURRENT FOCUS:
  - Learning      → Python
  - Building      → Web Projects
  - Improving     → Problem Solving
  - Ultimate Goal → Software Engineer
● ENVIRONMENT: BCA Curriculum / Self-Driven Practice
● TERMINAL: Interactive Web Shell v2.6.4`;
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
<span class="cmd-cyan">[ CANDIDATE DOSSIER: RAGHVENDRA ]</span>
Title: BCA Student • Frontend Developer • Aspiring Software Engineer
Education: Bachelor of Computer Applications (BCA)
Core Skills: HTML, CSS, JavaScript, Python, Java, SQL, Git/GitHub
Projects: SIH Healthcare Web App, Spam & Security Detection System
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


// --- FILE: js/cursor.js ---
/**
 * Futuristic Custom Dual-Layer Cursor
 * RAGHVENDRA.OS Cursor Subsystem
 */
function initCustomCursor() {
  // Check if device is touch-based or reduced-motion is requested
  if (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const dot = document.createElement("div");
  dot.className = "custom-cursor-dot";
  document.body.appendChild(dot);

  const ring = document.createElement("div");
  ring.className = "custom-cursor-ring";
  document.body.appendChild(ring);

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  window.addEventListener("mousedown", () => {
    ring.classList.add("cursor-click");
  });

  window.addEventListener("mouseup", () => {
    ring.classList.remove("cursor-click");
  });

  // Smooth trailing ring loop
  function render() {
    ringX += (mouseX - ringX) * 0.22;
    ringY += (mouseY - ringY) * 0.22;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(render);
  }
  render();

  // Clean event delegation for all interactive elements (zero listener leaks)
  const interactiveSelector = 'a, button, input, textarea, .project-card, .skill-card, .glass-card, .cmd-chip, .terminal-tab-btn, .filter-btn, .btn, [role="button"]';

  document.addEventListener("mouseover", (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      ring.classList.add("cursor-hover");
    }
  }, { passive: true });

  document.addEventListener("mouseout", (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      // Only remove if not moving into another child of the interactive element
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest(interactiveSelector)) {
        ring.classList.remove("cursor-hover");
      }
    }
  }, { passive: true });

  // Hide cursor cleanly when pointer leaves the window
  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  });

  // Hide immediately if touch event detected
  window.addEventListener("touchstart", () => {
    dot.style.display = "none";
    ring.style.display = "none";
  }, { once: true, passive: true });
}


// --- FILE: js/background.js ---
/**
 * Canvas Particle Constellation & Matrix Rain Background
 * RAGHVENDRA.OS Background Subsystem
 */
function initBackground() {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  // Particle Canvas Setup
  const canvas = document.createElement("canvas");
  canvas.id = "particle-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // Matrix Canvas Setup
  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixCtx = matrixCanvas ? matrixCanvas.getContext("2d") : null;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  if (matrixCanvas) {
    matrixCanvas.width = width;
    matrixCanvas.height = height;
  }

  // Particle Config
  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 14000), 85);
  const maxDistance = 140;
  const mouse = { x: null, y: null, radius: 160 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.65;
      this.vy = (Math.random() - 0.5) * 0.65;
      this.radius = Math.random() * 1.8 + 1;
      this.baseAlpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      // Mouse Proximity Interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 242, 254, ${this.baseAlpha})`;
      ctx.shadowColor = "rgba(0, 242, 254, 0.8)";
      ctx.shadowBlur = 6;
      ctx.fill();
    }
  }

  // Initialize Particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Mouse & Touch Interaction
  mouse.radius = width < 768 ? 90 : 160;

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

  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener("touchend", handlePointerLeave, { passive: true });
  window.addEventListener("touchcancel", handlePointerLeave, { passive: true });

  // Matrix Rain Mode Setup
  let updateMatrixDimensions = () => {};
  if (matrixCanvas && matrixCtx) {
    const chars = "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:=+*~#";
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
      if (matrixActive) {
        matrixCtx.fillStyle = "rgba(5, 7, 10, 0.1)";
        matrixCtx.fillRect(0, 0, width, height);

        matrixCtx.fillStyle = "#00f2fe";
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
      requestAnimationFrame(drawMatrix);
    }

    drawMatrix();
  }

  // Resize handler
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    mouse.radius = width < 768 ? 90 : 160;

    if (matrixCanvas) {
      matrixCanvas.width = width;
      matrixCanvas.height = height;
      updateMatrixDimensions();
    }

    // Keep particles inside new viewport bounds
    for (let i = 0; i < particles.length; i++) {
      if (particles[i].x > width) particles[i].x = Math.random() * width;
      if (particles[i].y > height) particles[i].y = Math.random() * height;
    }
  });

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Connect to mouse or touch pointer
      if (mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.4;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}


// --- FILE: js/boot.js ---
/**
 * RAGHVENDRA.OS Boot Sequence Controller
 * Guaranteed Opening Loading Animation
 */
function initBootSequence() {
  playBootLoader();
}

let activeBootInterval = null;
let activeFinishTimeout = null;
function playBootLoader() {
  // Clear any existing running boot timers
  if (activeBootInterval) {
    clearInterval(activeBootInterval);
    activeBootInterval = null;
  }
  if (activeFinishTimeout) {
    clearTimeout(activeFinishTimeout);
    activeFinishTimeout = null;
  }

  let bootScreen = document.getElementById("boot-screen");

  // Re-create boot screen if previously removed and user wants to replay
  if (!bootScreen) {
    bootScreen = document.createElement("div");
    bootScreen.id = "boot-screen";
    bootScreen.setAttribute("role", "dialog");
    bootScreen.setAttribute("aria-label", "System Initializing");
    bootScreen.innerHTML = `
      <div class="boot-terminal-box">
        <div class="boot-header-title">&gt; RAGHVENDRA.OS // BOOT LOADER v2.6.4</div>
        <div class="boot-logs-container" id="boot-logs"></div>
        <div class="boot-progress-bar-container">
          <div class="boot-progress-bar-fill" id="boot-progress-bar"></div>
        </div>
        <div class="boot-footer-bar">
          <span>PROGRESS: <span id="boot-progress-text" class="text-cyan">0%</span></span>
          <button class="boot-skip-btn" id="boot-skip-btn">SKIP [ESC]</button>
        </div>
      </div>
    `;
    document.body.appendChild(bootScreen);
  }

  bootScreen.classList.remove("boot-done");
  bootScreen.style.display = "flex";
  bootScreen.style.opacity = "1";
  bootScreen.style.visibility = "visible";
  bootScreen.style.pointerEvents = "auto";

  const logsContainer = document.getElementById("boot-logs");
  const progressBar = document.getElementById("boot-progress-bar");
  const progressText = document.getElementById("boot-progress-text");
  const skipBtn = document.getElementById("boot-skip-btn");

  if (!logsContainer) return;
  logsContainer.innerHTML = "";
  if (progressBar) progressBar.style.width = "0%";
  if (progressText) progressText.textContent = "0%";

  const logs = [
    { text: "INITIALIZING RAGHVENDRA.OS Kernel...", tag: "cyan" },
    { text: "Loading developer modules... [OK]", tag: "dim" },
    { text: "Loading projects database... [OK]", tag: "dim" },
    { text: "Loading skills & technical competencies... [OK]", tag: "dim" },
    { text: "Loading creativity & problem solving engine... [OK]", tag: "dim" },
    { text: "[████████████████████] 100%", tag: "cyan" },
    { text: "SYSTEM ONLINE. Welcome, Raghvendra.", tag: "green" }
  ];

  let currentStep = 0;
  let isFinished = false;

  function addLog(item) {
    const p = document.createElement("div");
    p.className = "boot-log-line";
    if (item.tag === "green") {
      p.innerHTML = `<span class="cmd-green" style="font-weight: 700;">${item.text}</span>`;
    } else if (item.tag === "cyan") {
      p.innerHTML = `<span class="cmd-cyan" style="font-weight: 600;">${item.text}</span>`;
    } else {
      p.innerHTML = `<span class="cmd-dim">${item.text}</span>`;
    }
    logsContainer.appendChild(p);
    soundFx.playKey();
  }

  function handleKeydown(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finishBoot();
    }
  }

  function finishBoot() {
    if (isFinished) return;
    isFinished = true;

    // Clean up event listeners and intervals immediately
    window.removeEventListener("keydown", handleKeydown);
    if (activeBootInterval) {
      clearInterval(activeBootInterval);
      activeBootInterval = null;
    }
    if (activeFinishTimeout) {
      clearTimeout(activeFinishTimeout);
      activeFinishTimeout = null;
    }

    soundFx.playBoot();
    bootScreen.classList.add("boot-done");

    setTimeout(() => {
      if (bootScreen && isFinished) {
        bootScreen.style.display = "none";
      }
    }, 600);
  }

  if (skipBtn) {
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      finishBoot();
    };
  }

  bootScreen.onclick = (e) => {
    // Only finish if clicking directly on overlay or terminal box
    finishBoot();
  };

  // Register clean keyboard listener
  window.addEventListener("keydown", handleKeydown);

  activeBootInterval = setInterval(() => {
    if (currentStep < logs.length) {
      addLog(logs[currentStep]);
      currentStep++;
      const progress = Math.min(100, Math.round((currentStep / logs.length) * 100));
      if (progressBar) progressBar.style.width = `${progress}%`;
      if (progressText) progressText.textContent = `${progress}%`;
    } else {
      clearInterval(activeBootInterval);
      activeBootInterval = null;
      activeFinishTimeout = setTimeout(finishBoot, 400);
    }
  }, 190);
}

// Global hook to allow replaying from terminal or button
window.replayBootAnimation = playBootLoader;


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

  // Tab Header Switching (Terminal vs Profile.ts vs Diagnostics)
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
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


// --- FILE: js/skills.js ---
/**
 * Skills Visualizer & Category Filter Subsystem
 * RAGHVENDRA.OS Skills Engine
 */
function initSkills() {
  const container = document.getElementById("skills-container");
  const filterBar = document.getElementById("skills-filter-bar");
  if (!container || !filterBar) return;

  // Render Filter Buttons
  filterBar.innerHTML = skillCategories
    .map(
      (cat, i) => `
      <button class="filter-btn ${i === 0 ? "active" : ""}" data-category="${cat.id}">
        ${cat.label}
      </button>
    `
    )
    .join("");

  // Render Skills Cards
  function renderSkills(category = "all") {
    const filtered = category === "all" 
      ? skillsData 
      : skillsData.filter((s) => s.category === category);

    container.innerHTML = filtered
      .map((skill, index) => {
        // Generate dot units
        let dotsHtml = "";
        for (let i = 1; i <= skill.maxLevel; i++) {
          dotsHtml += `<div class="dot-unit" data-fill="${i <= skill.level ? "true" : "false"}"></div>`;
        }

        const tagsHtml = skill.tags
          .map((t) => `<span class="skill-pill">${t}</span>`)
          .join("");

        return `
        <div class="skill-card reveal" style="transition-delay: ${index * 0.05}s">
          <div class="skill-header">
            <div class="skill-title-group">
              <div class="skill-icon-wrap">
                <span class="font-mono text-cyan" style="font-size: 0.95rem; font-weight: 700;">&lt;/&gt;</span>
              </div>
              <div>
                <h3 class="skill-name">${skill.name}</h3>
                <span class="text-muted font-mono" style="font-size: 0.72rem;">Category: ${skill.category.toUpperCase()}</span>
              </div>
            </div>
            <span class="skill-status-tag">${skill.status}</span>
          </div>

          <div class="skill-dots-row">
            <div class="skill-indicator-dots" data-level="${skill.level}">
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

    // Trigger dot animation observer
    animateSkillDots();
  }

  // Filter Click Handler
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    soundFx.playClick();
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.getAttribute("data-category");
    renderSkills(cat);
  });

  // Staggered Dot Fill Animation on Viewport Entry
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
        }, 80 + idx * 45);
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
 * Projects Section & 3D Interactive Modal Controller
 * RAGHVENDRA.OS Projects Engine
 */
function initProjects() {
  const container = document.getElementById("projects-container");
  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalContainer = document.getElementById("project-modal-container");
  const modalContent = document.getElementById("project-modal-body");
  const modalTitle = document.getElementById("project-modal-title");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalFooter = document.getElementById("project-modal-footer");

  if (!container) return;

  // Render Project Cards
  function renderProjects() {
    container.innerHTML = projectsData
      .map((proj, index) => {
        const techTags = proj.technologies
          .map((t) => `<span class="p-tech-tag">${t}</span>`)
          .join("");

        // Visual icon based on type
        let visualSymbol = `&lt;OS/DEV&gt;`;
        if (proj.visualType === "healthcare") visualSymbol = `+ HEALTH.IO`;
        if (proj.visualType === "security") visualSymbol = `[SHIELD_SEC]`;
        if (proj.visualType === "lab") visualSymbol = `// ACTIVE_LAB`;

        return `
        <div class="project-card reveal delay-${(index % 3) + 1}" data-id="${proj.id}">
          <div class="card-shine"></div>
          
          <div class="project-card-visual">
            ${
              proj.image
                ? `<img src="${proj.image}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md); opacity: 0.88;" />`
                : `<span class="font-mono text-cyan" style="font-size: 1.25rem; font-weight: 700; letter-spacing: 0.1em;">${visualSymbol}</span>`
            }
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
            <button class="btn btn-cyber btn-sm open-modal-trigger" data-id="${proj.id}">
              <span>Explore Details</span>
              <span class="font-mono">→</span>
            </button>

            ${
              proj.links.github
                ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <span>GitHub</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }
          </div>
        </div>
      `;
      })
      .join("");

    bind3DTilt();
    bindModalTriggers();
  }

  // 3D Parallax Tilt Physics on Hover
  function bind3DTilt() {
    // Disable on touch devices
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const cards = document.querySelectorAll(".project-card");

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  // Modal Open & Populate
  function openModal(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project) return;

    soundFx.playClick();

    modalTitle.innerHTML = `
      <span class="font-mono text-cyan" style="font-size: 1rem;">[SYS.PROJECT]</span>
      <span>${project.title}</span>
    `;

    const m = project.modalData;

    const archItems = m.architecture
      .map((item) => `<li>${item}</li>`)
      .join("");

    const challengeItems = m.challenges
      .map((item) => `<li>${item}</li>`)
      .join("");

    const techBadges = project.technologies
      .map((t) => `<span class="p-tech-tag">${t}</span>`)
      .join(" ");

    modalContent.innerHTML = `
      ${
        project.image
          ? `<div style="max-height: 240px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border-glass);">
               <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" />
             </div>`
          : ""
      }

      <div>
        <div class="modal-section-title">01 // PROJECT OVERVIEW</div>
        <p class="modal-text">${m.overview}</p>
      </div>

      <div class="modal-ps-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 1.25rem;">
        <div style="background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
          <div class="modal-section-title" style="color: #ef4444;">02 // PROBLEM STATEMENT</div>
          <p class="modal-text">${m.problem}</p>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(0,242,254,0.15);">
          <div class="modal-section-title" style="color: #10b981;">03 // PROPOSED SOLUTION</div>
          <p class="modal-text">${m.solution}</p>
        </div>
      </div>

      <div>
        <div class="modal-section-title">04 // ARCHITECTURE & MODULES</div>
        <ul class="modal-list">${archItems}</ul>
      </div>

      <div>
        <div class="modal-section-title">05 // MY ROLE & RESPONSIBILITIES</div>
        <p class="modal-text">${m.myRole}</p>
      </div>

      <div>
        <div class="modal-section-title">06 // CHALLENGES & KEY LEARNINGS</div>
        <ul class="modal-list">${challengeItems}</ul>
        <p class="modal-text" style="margin-top: 0.75rem; color: var(--accent-cyan);"><strong>Key Takeaway:</strong> ${m.learnings}</p>
      </div>

      <div>
        <div class="modal-section-title">07 // STACK EMPLOYED</div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem;">${techBadges}</div>
      </div>
    `;

    modalFooter.innerHTML = `
      <span class="font-mono text-muted" style="font-size: 0.78rem;">Category: ${project.category}</span>
      <div style="display: flex; gap: 0.75rem;">
        ${
          project.links.github
            ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
                <span>View on GitHub</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        <button class="btn btn-outline btn-sm close-modal-btn">Close</button>
      </div>
    `;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    // Bind footer close
    const footerClose = modalFooter.querySelector(".close-modal-btn");
    if (footerClose) {
      footerClose.addEventListener("click", closeModal);
    }
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    soundFx.playClick();
  }

  function bindModalTriggers() {
    document.querySelectorAll(".open-modal-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        openModal(id);
      });
    });

    // Also clicking the card opens the modal
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest("a") && !e.target.closest("button")) {
          const id = card.getAttribute("data-id");
          openModal(id);
        }
      });
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  renderProjects();
}


// --- FILE: js/github.js ---
/**
 * GitHub Showcase & Activity Feed Subsystem
 * RAGHVENDRA.OS GitHub Client
 */
function initGithub() {
  const container = document.getElementById("github-container");
  if (!container) return;

  const username = "raghvendra-13";
  const profileUrl = profileData.links.github;

  // Render initial card skeleton & UI structure
  container.innerHTML = `
    <div class="github-card reveal">
      <div class="github-profile-header">
        <div class="gh-user-info">
          <div class="gh-avatar-placeholder" id="gh-avatar">
            <span class="font-mono">R/</span>
          </div>
          <div>
            <div class="gh-name" id="gh-name">${profileData.name}</div>
            <div class="gh-handle" id="gh-handle">@${username}</div>
            <p class="text-muted" style="font-size: 0.85rem; margin-top: 0.25rem;" id="gh-bio">
              ${profileData.bio}
            </p>
          </div>
        </div>

        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber">
          <span>Explore GitHub Profile</span>
          <span class="font-mono">↗</span>
        </a>
      </div>

      <div class="gh-activity-container">
        <div class="gh-matrix-title">
          <span>DEVELOPER ACTIVITY & REPOSITORIES</span>
          <span class="text-cyan font-mono" style="font-size: 0.72rem;">● SYNCED DEV MATRIX</span>
        </div>

        <!-- Simulated Authentic GitHub Activity Matrix -->
        <div class="gh-activity-grid" id="gh-activity-grid"></div>
      </div>
    </div>
  `;

  // Populate Activity Matrix with randomized consistent levels
  const matrixGrid = document.getElementById("gh-activity-grid");
  if (matrixGrid) {
    let cellsHtml = "";
    // 28 cols * 7 rows = 196 cells
    const totalCells = 28 * 7;
    for (let i = 0; i < totalCells; i++) {
      // Deterministic pseudo-random pattern for realistic look
      const rand = (Math.sin(i * 999 + 42) + 1) / 2;
      let level = "";
      if (rand > 0.85) level = "lvl-3";
      else if (rand > 0.65) level = "lvl-2";
      else if (rand > 0.4) level = "lvl-1";

      cellsHtml += `<div class="gh-cell ${level}" title="Contribution Node ${i + 1}"></div>`;
    }
    matrixGrid.innerHTML = cellsHtml;
  }

  // Safe live API fetch with silent graceful fallback
  fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API response not OK");
      return res.json();
    })
    .then((data) => {
      if (data && data.avatar_url) {
        const avatarEl = document.getElementById("gh-avatar");
        if (avatarEl) {
          avatarEl.innerHTML = `<img src="${data.avatar_url}" alt="${username}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;" />`;
        }
      }
      if (data && data.bio) {
        const bioEl = document.getElementById("gh-bio");
        if (bioEl) bioEl.textContent = data.bio;
      }
    })
    .catch((err) => {
      // Graceful fallback to static data
      console.log("GitHub live data fallback active");
    });
}


// --- FILE: js/navigation.js ---
/**
 * Navigation, Scroll-Spy & Mobile Menu Subsystem
 * RAGHVENDRA.OS Navigation Engine
 */
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("nav-hamburger");
  const navMenu = document.getElementById("nav-menu");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");

  if (!navbar) return;

  // Scroll-Spy for active link tracking
  function updateActiveSection() {
    const scrollY = window.scrollY + 180;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const isAtBottom = window.scrollY + windowHeight >= docHeight - 60;

    let currentSectionId = null;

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

    if (currentSectionId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${currentSectionId}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", () => {
    updateActiveSection();
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains("mobile-open")) {
      navMenu.classList.remove("mobile-open");
    }
  }, { passive: true });
  updateActiveSection();

  // Smooth scroll & sound on click
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      soundFx.playClick();
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
          if (navMenu && navMenu.classList.contains("mobile-open")) {
            navMenu.classList.remove("mobile-open");
          }
        }
      }
    });
  });

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      soundFx.playClick();
      navMenu.classList.toggle("mobile-open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove("mobile-open");
      }
    });
  }

  // Sound Toggle Button
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const enabled = soundFx.toggle();
      soundToggleBtn.innerHTML = enabled
        ? `<span class="font-mono text-cyan" style="font-size: 0.8rem;">🔊 ON</span>`
        : `<span class="font-mono text-muted" style="font-size: 0.8rem;">🔇 OFF</span>`;
      soundToggleBtn.setAttribute("title", enabled ? "Audio Effects: ON" : "Audio Effects: OFF");
    });
  }

  // Reboot OS Button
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










// Session start timestamp for uptime counter
window.__sessionStartTime = Date.now();

function initApp() {
  // 1. Initialize Canvas Background & Cursor
  initBackground();
  initCustomCursor();

  // 2. Initialize Boot Sequence
  initBootSequence();

  // 3. Initialize Interactive Modules
  initNavigation();
  initTerminal();
  initSkills();
  initProjects();
  initGithub();

  // 4. Initialize Scroll Reveal System
  initScrollReveals();

  // 5. Initialize Live System Telemetry in Footer
  initTelemetryClock();
  initVisitorTelemetry();

  // 6. Setup Copy Email & Toast feedback
  setupCopyEmail();

  // 7. Render dynamic profile info
  renderProfileBindings();

  // 8. Initialize Cyber Transmission Form & Firebase Subsystem
  initContactTransmission();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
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
    { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
  );

  revealElements.forEach((el) => {
    // Check if already in viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("revealed");
    } else {
      observer.observe(el);
    }
  });
}

// Live Local Clock & Uptime Counter in Footer
function initTelemetryClock() {
  const clockEl = document.getElementById("telemetry-clock");
  const uptimeEl = document.getElementById("telemetry-uptime");

  function update() {
    const now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    if (uptimeEl) {
      const elapsedSec = Math.floor((Date.now() - window.__sessionStartTime) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      uptimeEl.textContent = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
    }
  }

  update();
  setInterval(update, 1000);
}

// Copy Email with Toast Feedback
function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("copy-toast");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      soundFx.playClick();
      const email = profileData.links.email;
      navigator.clipboard.writeText(email).then(() => {
        if (toast) {
          toast.textContent = `Copied ${email} to clipboard!`;
          toast.classList.add("show");
          setTimeout(() => {
            toast.classList.remove("show");
          }, 2800);
        }
      }).catch(() => {
        if (toast) {
          toast.textContent = `Email: ${email}`;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2800);
        }
      });
    });
  }
}

// Render dynamic profile elements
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

  // Achievement card
  const achContainer = document.getElementById("achievement-content");
  if (achContainer) {
    const ach = profileData.achievement;
    achContainer.innerHTML = `
      <div class="achievement-header">
        <div class="achievement-icon-crest">
          <span class="font-mono">★</span>
        </div>
        <div>
          <div class="achievement-category">${ach.category}</div>
          <div class="achievement-title-field">${ach.title}</div>
        </div>
      </div>

      <p class="modal-text" style="margin-top: 0.75rem;">${ach.description}</p>

      <div class="achievement-details-grid">
        <div class="ach-field">
          <span class="ach-field-label">Achievement</span>
          <span class="ach-field-val text-cyan">${ach.title}</span>
        </div>
        <div class="ach-field">
          <span class="ach-field-label">Recognition</span>
          <span class="ach-field-val">${ach.recognition}</span>
        </div>
        <div class="ach-field">
          <span class="ach-field-label">Year</span>
          <span class="ach-field-val">${ach.year}</span>
        </div>
      </div>

      <div class="editable-hint">
        💡 <strong>Editable Placeholder:</strong> You can update this achievement title and year directly in <code>data/profile.js</code>.
      </div>
    `;
  }

  // Dynamic link bindings for Socials & Resume
  const linkedinBtn = document.getElementById("contact-btn-linkedin");
  if (linkedinBtn && profileData.links.linkedin) {
    linkedinBtn.href = profileData.links.linkedin;
  }

  const heroGhBtn = document.getElementById("hero-btn-github");
  if (heroGhBtn && profileData.links.github) {
    heroGhBtn.href = profileData.links.github;
  }

  const contactGhBtn = document.getElementById("contact-btn-gh");
  if (contactGhBtn && profileData.links.github) {
    contactGhBtn.href = profileData.links.github;
  }

  const resumeBtn = document.getElementById("download-resume-btn");
  if (resumeBtn && profileData.links.resumeUrl) {
    resumeBtn.href = profileData.links.resumeUrl;
  }
}

// Transmission Form Subsystem for Unified Bundle
function initContactTransmission() {
  const form = document.getElementById("transmission-form");
  const submitBtn = document.getElementById("tx-submit-btn");
  const badge = document.getElementById("tx-backend-badge");
  const feedbackBox = document.getElementById("hud-tx-feedback");
  const feedbackLog = document.getElementById("hud-tx-log");
  const feedbackStatus = document.getElementById("hud-tx-log-status");

  if (badge) badge.textContent = "BACKEND: DEMO READY";
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    soundFx.playClick();

    const name = (form.name.value || "").trim();
    const email = (form.email.value || "").trim();
    const message = (form.message.value || "").trim();

    if (!name || !email || !message) {
      if (feedbackBox) feedbackBox.style.display = "block";
      if (feedbackStatus) {
        feedbackStatus.textContent = "VALIDATION ERROR";
        feedbackStatus.className = "log-error";
      }
      if (feedbackLog) {
        feedbackLog.innerHTML = `<div class="log-line log-error">&gt; Missing required fields: Name, Email & Message required.</div>`;
      }
      return;
    }

    if (feedbackBox) feedbackBox.style.display = "block";
    if (feedbackStatus) {
      feedbackStatus.textContent = "TRANSMITTING...";
      feedbackStatus.className = "text-cyan";
    }
    if (feedbackLog) {
      feedbackLog.innerHTML = `
        <div class="log-line text-cyan">&gt; [1/3] Encrypting transmission payload...</div>
        <div class="log-line text-cyan">&gt; [2/3] Handshake simulated (file:// fallback mode)...</div>
      `;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector(".btn-tx-text");
      if (btnText) btnText.textContent = "TRANSMITTING...";
    }

    setTimeout(() => {
      soundFx.playChime();
      const packetId = `TX-${Date.now().toString(36).toUpperCase()}`;

      if (feedbackStatus) {
        feedbackStatus.textContent = "TRANSMITTED [200 OK]";
        feedbackStatus.className = "log-success";
      }
      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-success">&gt; [3/3] Packet confirmed! ID: ${packetId}</div>
          <div class="log-line log-warn" style="font-size: 0.72rem; margin-top: 4px;">&gt; ⚡ Demo Mode: Message captured locally. Connect your Firebase credentials in js/firebase-config.js for live Google Cloud sync.</div>
        `;
      }

      setTimeout(() => form.reset(), 1500);

      if (submitBtn) {
        submitBtn.disabled = false;
        const btnText = submitBtn.querySelector(".btn-tx-text");
        if (btnText) btnText.textContent = "TRANSMIT PACKET";
      }
    }, 500);
  });
}

function initVisitorTelemetry() {
  const visitsEl = document.getElementById("telemetry-visits");
  if (!visitsEl) return;
  visitsEl.textContent = "142 PINGS";
}

})();

