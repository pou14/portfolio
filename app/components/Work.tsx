import { FaShieldAlt, FaPlane, FaGamepad, FaCode, FaNetworkWired } from "react-icons/fa";

const projects = [
  {
    "category": "security software",
    "name": "AttackLabs",
    "label": "SECURITY · SHOWCASE WINNER",
    "description": "An ARM64 capture the flag platform for learning binary exploitation in the browser.",
    "tags": [
      "ARM64",
      "Binary exploitation",
      "CTF"
    ],
    "featured": true,
    "sections": [
      [
        "Challenges",
        "Buffer overflows, stack canaries and return oriented programming."
      ],
      [
        "Security",
        "Isolated challenge environments and access controls."
      ],
      [
        "Awards",
        "First place at the Engineering Project Showcase and NobleReach Award."
      ]
    ]
  },
  {
    "category": "software security",
    "name": "Delay Queen",
    "label": "PERSONAL PROJECT",
    "description": "A private flight diary with interactive route maps, delay analytics and personalized annual reports.",
    "tags": [
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "D1",
      "SQLite",
      "OAuth",
      "MapLibre"
    ],
    "featured": true,
    "sections": [
      [
        "Architecture",
        "React, Cloudflare Workers and D1 with two flight data providers."
      ],
      [
        "Privacy",
        "Google OAuth, invitations and private flight records."
      ],
      [
        "Features",
        "Interactive maps, delay analytics, 130 achievement levels and annual reports."
      ],
      [
        "Reliability",
        "Atomic quota tracking, caching and request deduplication."
      ]
    ]
  },
  {
    "category": "software",
    "name": "GameBox",
    "label": "SOFTWARE · INFORMATION RETRIEVAL",
    "description": "A game discovery platform with personalized recommendations, search, and social features.",
    "tags": [
      "Next.js",
      "Flask",
      "PostgreSQL"
    ],
    "link": "https://gamebox-frontend.onrender.com/",
    "featured": true,
    "sections": [
      [
        "Recommendations",
        "Hybrid preference, user and item collaborative filtering."
      ],
      [
        "Search",
        "BM25 ranking and metadata similarity."
      ],
      [
        "Group discovery",
        "Average and least misery aggregation."
      ]
    ]
  },
  {
    "category": "network",
    "name": "Concurrent Traceroute",
    "label": "NETWORKING",
    "description": "A Windows tool for tracing network paths with concurrent probes.",
    "tags": [
      "C++",
      "Winsock",
      "ICMP"
    ],
    "featured": false,
    "sections": [
      [
        "Implementation",
        "Concurrent ICMP probes, reverse DNS and RTT measurement."
      ],
      [
        "Reliability",
        "Adaptive retransmission using Winsock."
      ]
    ]
  },
  {
    "category": "security",
    "name": "LuckyCat Malware Analysis",
    "label": "SECURITY ANALYSIS",
    "description": "An analysis of LuckyCat malware, its command and control behavior, and techniques for evading analysis.",
    "tags": [
      "Ghidra",
      "Reverse engineering"
    ],
    "featured": false,
    "sections": [
      [
        "Analysis",
        "Ghidra, Wireshark and ProcMon."
      ],
      [
        "Findings",
        "Remote access Trojan, obfuscation and persistence."
      ],
      [
        "Remediation",
        "Indicator extraction, registry cleanup and network blocking."
      ]
    ]
  },
  {
    "category": "security software",
    "name": "Bookstore Application",
    "label": "SECURE SOFTWARE",
    "description": "A desktop bookstore application with customer and manager access controls.",
    "tags": [
      "Java",
      "RBAC",
      "MySQL"
    ],
    "featured": false,
    "sections": [
      [
        "Backend",
        "Java, Python REST and MySQL."
      ],
      [
        "Security",
        "Password hashing, sessions, RBAC and input validation."
      ],
      [
        "Features",
        "Orders, inventory and email notifications."
      ]
    ]
  },
  {
    "category": "security",
    "name": "Cybersecurity Risk Assessment",
    "label": "SECURITY RISK",
    "description": "An academic risk assessment using NIST and FedRAMP frameworks.",
    "tags": [
      "NIST 800-53",
      "Risk analysis"
    ],
    "featured": false,
    "sections": [
      [
        "Frameworks",
        "NIST and FedRAMP."
      ],
      [
        "Deliverables",
        "Risk register, impact assessment and mitigation recommendations."
      ]
    ]
  },
  {
    "category": "network",
    "name": "Aggie Shell",
    "label": "SYSTEMS",
    "description": "A Unix command interpreter for running and managing processes.",
    "tags": [
      "C/C++",
      "Linux",
      "System calls"
    ],
    "featured": false,
    "sections": [
      [
        "Implementation",
        "Unix system calls, pipelines and process control."
      ],
      [
        "Features",
        "Job management and command execution."
      ]
    ]
  },
  {
    "category": "software",
    "name": "Travel Assistant LINE Bot",
    "label": "AI APPLICATION",
    "description": "A LINE bot for travel recommendations and itinerary planning.",
    "tags": [
      "Python",
      "RAG",
      "APIs"
    ],
    "featured": false,
    "sections": [
      [
        "Architecture",
        "Python, retrieval augmented generation and external APIs."
      ],
      [
        "Automation",
        "Dataset integration and CI/CD pipelines."
      ]
    ]
  },
  {
    "category": "software",
    "name": "Panda Express POS System",
    "label": "SOFTWARE",
    "description": "An academic point of sale system with cashier and manager functions.",
    "tags": [
      "Java",
      "PostgreSQL"
    ],
    "featured": false,
    "sections": [
      [
        "Backend",
        "Java and PostgreSQL."
      ],
      [
        "Features",
        "Orders, employee management and reporting."
      ],
      [
        "Interfaces",
        "TypeScript online ordering and self service kiosks."
      ]
    ]
  }
];

export default function Work() {
  return (
    <section className="panel" hidden id="projects">
      <header className="work-intro">
        <div className="eyebrow">PROJECT PORTFOLIO / 2026</div>
        <h2>Building ideas into systems<span className="accent">.</span></h2>
        <p>Selected work across cybersecurity, software engineering, artificial intelligence and computer systems.</p>
      </header>
      <div className="work-controls">
        <div className="searchline">
          <label htmlFor="project-search">Find a project</label>
          <input id="project-search" placeholder="Search projects or technologies…" type="search" />
          <span id="project-count" role="status" />
          <label className="sort-label" htmlFor="project-sort">Sort</label>
          <select id="project-sort"><option value="featured">Featured order</option><option value="az">Name (A to Z)</option><option value="za">Name (Z to A)</option></select>
        </div>
        <div aria-label="Project filters" className="filters">
          {[["all","All"],["featured","Featured"],["security","Cybersecurity"],["network","Networking / Systems"],["software","Software / AI"]].map(([value,label])=><button key={value} className={value==="all"?"active":undefined} data-filter={value} aria-pressed={value==="all"}>{label}</button>)}
        </div>
      </div>
      <div className="grid work-grid" id="project-grid">
        {projects.map((project,index)=>{
          const Icon=project.name==="AttackLabs"?FaShieldAlt:project.name==="Delay Queen"?FaPlane:project.name==="GameBox"?FaGamepad:project.category.includes("security")?FaShieldAlt:project.category==="network"?FaNetworkWired:FaCode;
          return <article key={project.name} className={"project work-card"+(project.featured?" work-feature":"")+(index===0?" work-lead":"")} data-category={project.category+(project.featured?" featured":"")} data-name={project.name} data-order={index}>
            <div className="work-card-body">
              <div className="work-card-top"><span className="work-icon"><Icon aria-hidden="true"/></span><div className="category">{project.label}</div>{project.featured&&<span className="work-star" title="Featured project" aria-label="Featured project">★</span>}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <details><summary>{project.featured?"Explore case study":"Technical details"}</summary>
                {project.sections.map(([heading,body])=><section className="work-detail" key={heading}><h4>{heading}</h4><p>{body}</p></section>)}
                {"link" in project&&project.link&&<a href={project.link} rel="noopener noreferrer" target="_blank">Live site ↗</a>}
              </details>
            </div>
          </article>;
        })}
      </div>
      <div className="empty-state" hidden id="project-empty">No matching projects. <button id="clear-projects">Reset filters</button></div>
    </section>
  );
}
