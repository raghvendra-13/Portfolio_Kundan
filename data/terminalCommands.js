/**
 * Terminal Commands & Interactive Shell Handlers
 * RAGHVENDRA.OS Terminal Subsystem
 */

import { profileData } from "./profile.js";
import { projectsData } from "./projects.js";
import { skillsData, getSkillDots } from "./skills.js";

export const terminalCommands = {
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

