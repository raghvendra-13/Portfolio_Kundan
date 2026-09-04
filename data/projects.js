/**
 * Projects Data Configuration
 * RAGHVENDRA.OS
 * 
 * Instructions: You can easily add or edit your projects here.
 * Detailed modal contents (Problem, Solution, Architecture, etc.)
 * are structured cleanly with editable placeholders.
 */

export const projectsData = [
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
