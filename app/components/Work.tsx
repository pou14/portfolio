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
    "notes": "Developed challenges covering buffer overflows, stack canaries, return oriented programming, and reverse shells. Built secure challenge environments and backend infrastructure with authentication and access controls. The project earned first place among more than 15 CS teams and the NobleReach Award.",
    "featured": true,
    "sections": [
      [
        "Implementation",
        "ARM64 capture the flag challenges cover buffer overflows, stack canaries and return oriented programming."
      ],
      [
        "Security",
        "Secure challenge environments, authentication and access controls support browser based learning."
      ],
      [
        "Recognition",
        "First place among more than 15 CS teams at the Engineering Project Showcase and recipient of the NobleReach Award."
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
    "notes": "Built a bilingual application with private travel records, customizable dashboards, friends statistics and 26 achievements across 130 levels.",
    "featured": true,
    "sections": [
      [
        "Architecture",
        "React and TypeScript connect to a Cloudflare Worker REST API backed by D1 SQLite. Two aviation data providers are selected according to flight date."
      ],
      [
        "Security",
        "Google OAuth with PKCE, state and nonce checks, invitation controls and owner scoped records protect private diaries."
      ],
      [
        "Reliability",
        "Atomic quota reservations, caching, request deduplication, emergency provider controls and guarded database updates manage resource usage. Unit, integration and browser tests cover application workflows."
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
    "notes": "Combines preference scoring with user and item collaborative filtering. Uses BM25 search and supports similar game discovery and group recommendations. Built with Next.js, Flask, and PostgreSQL.",
    "link": "https://gamebox-frontend.onrender.com/",
    "featured": true,
    "sections": [
      [
        "Architecture",
        "Next.js, Flask and Supabase PostgreSQL integrate IGDB metadata, personal libraries and ratings."
      ],
      [
        "Recommendation",
        "Hybrid preference scoring and user and item collaborative filtering support personal recommendations. BM25 search and metadata overlap support discovery."
      ],
      [
        "Group discovery",
        "Group recommendations combine individual scores using average and least misery aggregation, with platform and multiplayer constraints."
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
    "notes": "Implemented TTL probes, reverse DNS lookups, RTT measurement, and adaptive retransmission in C++ using Winsock.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Implemented TTL probes, reverse DNS lookups, RTT measurement, and adaptive retransmission in C++ using Winsock."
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
    "notes": "Used Ghidra, Wireshark, and ProcMon to examine the attack chain, obfuscation, and persistence. Classified the malware as a remote access Trojan and proposed remediation, including indicator extraction, registry cleanup, and network blocking.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Used Ghidra, Wireshark, and ProcMon to examine the attack chain, obfuscation, and persistence. Classified the malware as a remote access Trojan and proposed remediation, including indicator extraction, registry cleanup, and network blocking."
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
    "notes": "Built a Java and Python REST backend with MySQL, password hashing, and session management. Added order processing, book management, email notifications, and input validation to help prevent SQL injection.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Built a Java and Python REST backend with MySQL, password hashing, and session management. Added order processing, book management, email notifications, and input validation to help prevent SQL injection."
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
    "notes": "Led a team assessment of operational, financial, supply chain, and compliance impacts. Developed a risk register and presented recommendations.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Led a team assessment of operational, financial, supply chain, and compliance impacts. Developed a risk register and presented recommendations."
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
    "notes": "Implemented pipelines, process control, and job management using system calls.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Implemented pipelines, process control, and job management using system calls."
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
    "notes": "Built the assistant with Python, machine learning, retrieval augmented generation, and external APIs. Integrated datasets and automated CI/CD pipelines.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Built the assistant with Python, machine learning, retrieval augmented generation, and external APIs. Integrated datasets and automated CI/CD pipelines."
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
    "notes": "Built order processing, employee management, and reporting with Java and PostgreSQL. Designed online ordering and self service kiosk interfaces using TypeScript.",
    "featured": false,
    "sections": [
      [
        "Technical details",
        "Built order processing, employee management, and reporting with Java and PostgreSQL. Designed online ordering and self service kiosk interfaces using TypeScript."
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
            {project.featured&&<div className="work-visual" aria-hidden="true"><span>PROJECT / {String(index+1).padStart(2,"0")}</span><Icon/><span>{project.label}</span></div>}
            <div className="work-card-body">
              <div className="category">{project.label}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              {"link" in project&&project.link&&<a href={project.link} rel="noopener noreferrer" target="_blank">Live site ↗</a>}
              <details><summary>{project.featured?"Explore case study":"Technical details"}</summary>
                {project.featured&&<p>{project.notes}</p>}
                {project.sections.map(([heading,body])=><section className="work-detail" key={heading}><h4>{heading}</h4><p>{body}</p></section>)}
              </details>
            </div>
          </article>;
        })}
      </div>
      <div className="empty-state" hidden id="project-empty">No matching projects. <button id="clear-projects">Reset filters</button></div>
    </section>
  );
}
