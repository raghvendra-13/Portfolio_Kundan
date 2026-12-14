/**
 * Projects Data Configuration
 * RAGHVENDRA.OS
 * 
 * Instructions: Add or edit projects here without touching HTML or rendering logic.
 * Preserve honest status & links (do not set demo URLs until deployed).
 */

export const projectsData = [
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
