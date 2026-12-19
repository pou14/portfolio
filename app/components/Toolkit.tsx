import type React from "react";
import SkillTag from "./SkillTag";

export default function Toolkit() {
  return (
    <section className="panel" hidden id="skills">
    <div className="toolkit-intro">
    <div>
    <h2>{"Technical toolkit"}<span className="accent">{"."}
    </span>
    </h2>
    <p>{"Languages, tools, and technologies I use in cybersecurity and software development."}
    </p>
    </div>
    <div className="toolkit-summary">
    <strong>{"43"}
    </strong>
    <small>{"TOOLS & TECHNOLOGIES"}
    </small>
    </div>
    </div>
    <div className="toolkit-controls">
    <div className="searchline">
    <label htmlFor="skill-search">{"Search toolkit"}
    </label>
    <input id="skill-search" placeholder="Find a tool, language, or domain…" type="search" />
    <span id="skill-count" role="status">
    </span>
    <button id="skill-reset" type="button">{"Reset"}
    </button>
    </div>
    <div aria-label="Skill categories" className="filters">
    <button aria-pressed="true" data-skill-filter="all">{"All domains"}
    </button>
    <button aria-pressed="false" data-skill-filter="Languages">{"Programming"}
    </button>
    <button aria-pressed="false" data-skill-filter="Security">{"Security tools"}
    </button>
    <button aria-pressed="false" data-skill-filter="Enterprise & AI security">{"Enterprise & AI"}
    </button>
    <button aria-pressed="false" data-skill-filter="Systems & networks">{"Systems & networks"}
    </button>
    <button aria-pressed="false" data-skill-filter="Software development">{"Development"}
    </button>
    </div>
    </div>
    <div className="toolkit-grid">
    <article className="skill-card" data-skill-group="Languages" style={{"--card-tone":"#9ae6a9"} as React.CSSProperties}>
    <header className="skill-card-header">
    <div className="skill-icon">
    <svg aria-hidden="true" fill="none" height={26} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width={26}>
    <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18">
    </path>
    </svg>
    </div>
    <div className="skill-index">
    <span>{"11 SKILLS"}
    </span>
    </div>
    </header>
    <h3>{"Languages"}
    </h3>
    <p>{"Languages for systems programming, web applications, and automation."}
    </p>
    <div className="skill-tags">
    <SkillTag name="C/C++" />
    <SkillTag name="Python" />
    <SkillTag name="Java" />
    <SkillTag name="TypeScript" />
    <SkillTag name="JavaScript" />
    <SkillTag name="SQL" />
    <SkillTag name="Assembly" />
    <SkillTag name="C#" />
    <SkillTag name="Shell scripting" />
    <SkillTag name="PHP" />
    <SkillTag name="HTML/CSS" />
    </div>
    </article>
    <article className="skill-card" data-skill-group="Security" style={{"--card-tone":"#c0e7a5"} as React.CSSProperties}>
    <header className="skill-card-header">
    <div className="skill-icon">
    <svg aria-hidden="true" fill="none" height={26} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width={26}>
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z">
    </path>
    <path d="m9 12 2 2 4-4">
    </path>
    </svg>
    </div>
    <div className="skill-index">
    <span>{"09 SKILLS"}
    </span>
    </div>
    </header>
    <h3>{"Security"}
    </h3>
    <p>{"Tools and concepts for security testing, reverse engineering, traffic analysis, and access control."}
    </p>
    <div className="skill-tags">
    <SkillTag name="Ghidra" />
    <SkillTag name="GDB" />
    <SkillTag name="Burp Suite" />
    <SkillTag name="Nmap" />
    <SkillTag name="ProcMon" />
    <SkillTag name="Wireshark" />
    <SkillTag name="ARM64" />
    <SkillTag name="RBAC" />
    <SkillTag name="NIST 800-53" />
    </div>
    </article>
    <article className="skill-card" data-skill-group="Enterprise & AI security" style={{"--card-tone":"#80d7b1"} as React.CSSProperties}>
    <header className="skill-card-header">
    <div className="skill-icon">
    <svg aria-hidden="true" fill="none" height={26} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width={26}>
    <rect height={14} rx="3" width={14} x="5" y="5">
    </rect>
    <path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4M10 9h4v6h-4z">
    </path>
    </svg>
    </div>
    <div className="skill-index">
    <span>{"08 SKILLS"}
    </span>
    </div>
    </header>
    <h3>{"Enterprise & AI security"}
    </h3>
    <p>{"Tools and concepts for enterprise security, risk assessment, and automation, including Model Context Protocol (MCP)."}
    </p>
    <div className="skill-tags">
    <SkillTag name="MCP" />
    <SkillTag name="Zscaler" />
    <SkillTag name="Axonius" />
    <SkillTag name="ServiceNow CMDB" />
    <SkillTag name="Vendor risk" />
    <SkillTag name="AI governance" />
    <SkillTag name="Cloud security" />
    <SkillTag name="Firewall security" />
    </div>
    </article>
    <article className="skill-card" data-skill-group="Systems & networks" style={{"--card-tone":"#92c9b0"} as React.CSSProperties}>
    <header className="skill-card-header">
    <div className="skill-icon">
    <svg aria-hidden="true" fill="none" height={26} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width={26}>
    <rect height={6} rx="1" width={6} x="9" y="2">
    </rect>
    <rect height={6} rx="1" width={6} x="2" y="16">
    </rect>
    <rect height={6} rx="1" width={6} x="16" y="16">
    </rect>
    <path d="M12 8v4H5v4m7-4h7v4">
    </path>
    </svg>
    </div>
    <div className="skill-index">
    <span>{"05 SKILLS"}
    </span>
    </div>
    </header>
    <h3>{"Systems & networks"}
    </h3>
    <p>{"Operating systems, networking protocols, and development infrastructure."}
    </p>
    <div className="skill-tags">
    <SkillTag name="Linux" />
    <SkillTag name="TCP/IP" />
    <SkillTag name="Winsock" />
    <SkillTag name="VMware" />
    <SkillTag name="Git" />
    </div>
    </article>
    <article className="skill-card" data-skill-group="Software development" style={{"--card-tone":"#b2d6a7"} as React.CSSProperties}>
    <header className="skill-card-header">
    <div className="skill-icon">
    <svg aria-hidden="true" fill="none" height={26} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width={26}>
    <rect height={18} rx="3" width={18} x="3" y="3">
    </rect>
    <path d="M3 9h18m-13-3h.01m3 0h.01m-4 7 3 3-3 3m6 0h4">
    </path>
    </svg>
    </div>
    <div className="skill-index">
    <span>{"10 SKILLS"}
    </span>
    </div>
    </header>
    <h3>{"Software development"}
    </h3>
    <p>{"Frameworks, APIs, and databases for building applications."}
    </p>
    <div className="skill-tags">
    <SkillTag name="React" />
    <SkillTag name="Next.js" />
    <SkillTag name="Flask" />
    <SkillTag name="Spring Boot" />
    <SkillTag name="REST" />
    <SkillTag name="PostgreSQL" />
    <SkillTag name="Cloudflare Workers" />
    <SkillTag name="SQLite" />
    <SkillTag name="OAuth" />
    <SkillTag name="MapLibre" />
    </div>
    </article>
    </div>
    <div className="empty-state" hidden id="skill-empty">{"No matching skills. Try another search or reset the filters."}
    </div>
    </section>
  );
}
