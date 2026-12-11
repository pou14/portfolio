import type React from "react";

export default function Work() {
  return (
    <section className="panel" hidden id="projects">
    <h2>{"Selected work"}
    </h2>
    <p>{"Projects in cybersecurity, networking, and software engineering."}
    </p>
    <div className="searchline">
    <label htmlFor="project-search">{"Find a project"}
    </label>
    <input id="project-search" placeholder="Search name, technology, or topic…" type="search" />
    <span id="project-count" role="status">
    </span>
    <label className="sort-label" htmlFor="project-sort">{"Sort"}
    </label>
    <select id="project-sort">
    <option value="featured">{"Featured order"}
    </option>
    <option value="az">{"Name (A to Z)"}
    </option>
    <option value="za">{"Name (Z to A)"}
    </option>
    </select>
    </div>
    <div aria-label="Project filters" className="filters">
    <button className="active" data-filter="all">{"All"}
    </button>
    <button data-filter="security">{"Cybersecurity"}
    </button>
    <button data-filter="network">{"Networking / Systems"}
    </button>
    <button data-filter="software">{"Software / AI"}
    </button>
    </div>
    <div className="grid" id="project-grid">
    <article className="project" data-category="security software" data-name="AttackLabs" data-order="0">
    <div className="category">{"01 / SECURITY · SHOWCASE WINNER"}
    </div>
    <h3>{"AttackLabs"}
    </h3>
    <p>{"An ARM64 capture the flag platform for learning binary exploitation in the browser."}
    </p>
    <div className="tags">
    <span>{"ARM64"}
    </span>
    <span>{"Binary exploitation"}
    </span>
    <span>{"CTF"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Developed challenges covering buffer overflows, stack canaries, return oriented programming, and reverse shells. Built secure challenge environments and backend infrastructure with authentication and access controls. The project earned first place among more than 15 CS teams and the NobleReach Award."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="GameBox" data-order="1">
    <div className="category">{"02 / SOFTWARE · INFORMATION RETRIEVAL"}
    </div>
    <h3>{"GameBox"}
    </h3>
    <p>{"A game discovery platform with personalized recommendations, search, and social features."}
    </p>
    <div className="tags">
    <span>{"Next.js"}
    </span>
    <span>{"Flask"}
    </span>
    <span>{"PostgreSQL"}
    </span>
    </div>
    <a href="https://gamebox-frontend.onrender.com/" rel="noopener noreferrer" target="_blank">{"Live site ↗"}</a>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Combines preference scoring with user and item collaborative filtering. Uses BM25 search and supports similar game discovery and group recommendations. Built with Next.js, Flask, and PostgreSQL."}
    </p>
    </details>
    </article>
    <article className="project" data-category="network" data-name="Concurrent Traceroute" data-order="2">
    <div className="category">{"03 / NETWORKING"}
    </div>
    <h3>{"Concurrent Traceroute"}
    </h3>
    <p>{"A Windows tool for tracing network paths with concurrent probes."}
    </p>
    <div className="tags">
    <span>{"C++"}
    </span>
    <span>{"Winsock"}
    </span>
    <span>{"ICMP"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Implemented TTL probes, reverse DNS lookups, RTT measurement, and adaptive retransmission in C++ using Winsock."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security" data-name="LuckyCat Malware Analysis" data-order="3">
    <div className="category">{"04 / SECURITY ANALYSIS"}
    </div>
    <h3>{"LuckyCat Malware Analysis"}
    </h3>
    <p>{"An analysis of LuckyCat malware, its command and control behavior, and techniques for evading analysis."}
    </p>
    <div className="tags">
    <span>{"Ghidra"}
    </span>
    <span>{"Reverse engineering"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Used Ghidra, Wireshark, and ProcMon to examine the attack chain, obfuscation, and persistence. Classified the malware as a remote access Trojan and proposed remediation, including indicator extraction, registry cleanup, and network blocking."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security software" data-name="Bookstore Application" data-order="4">
    <div className="category">{"05 / SECURE SOFTWARE"}
    </div>
    <h3>{"Bookstore Application"}
    </h3>
    <p>{"A desktop bookstore application with customer and manager access controls."}
    </p>
    <div className="tags">
    <span>{"Java"}
    </span>
    <span>{"RBAC"}
    </span>
    <span>{"MySQL"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Built a Java and Python REST backend with MySQL, password hashing, and session management. Added order processing, book management, email notifications, and input validation to help prevent SQL injection."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security" data-name="Cybersecurity Risk Assessment" data-order="5">
    <div className="category">{"06 / SECURITY RISK"}
    </div>
    <h3>{"Cybersecurity Risk Assessment"}
    </h3>
    <p>{"An academic risk assessment using NIST and FedRAMP frameworks."}
    </p>
    <div className="tags">
    <span>{"NIST 800-53"}
    </span>
    <span>{"Risk analysis"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Led a team assessment of operational, financial, supply chain, and compliance impacts. Developed a risk register and presented recommendations."}
    </p>
    </details>
    </article>
    <article className="project" data-category="network" data-name="Aggie Shell" data-order="6">
    <div className="category">{"07 / SYSTEMS"}
    </div>
    <h3>{"Aggie Shell"}
    </h3>
    <p>{"A Unix command interpreter for running and managing processes."}
    </p>
    <div className="tags">
    <span>{"C/C++"}
    </span>
    <span>{"Linux"}
    </span>
    <span>{"System calls"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Implemented pipelines, process control, and job management using system calls."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="Travel Assistant LINE Bot" data-order="7">
    <div className="category">{"08 / AI APPLICATION"}
    </div>
    <h3>{"Travel Assistant LINE Bot"}
    </h3>
    <p>{"A LINE bot for travel recommendations and itinerary planning."}
    </p>
    <div className="tags">
    <span>{"Python"}
    </span>
    <span>{"RAG"}
    </span>
    <span>{"APIs"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Built the assistant with Python, machine learning, retrieval augmented generation, and external APIs. Integrated datasets and automated CI/CD pipelines."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="Panda Express POS System" data-order="8">
    <div className="category">{"09 / SOFTWARE"}
    </div>
    <h3>{"Panda Express POS System"}
    </h3>
    <p>{"An academic point of sale system with cashier and manager functions."}
    </p>
    <div className="tags">
    <span>{"Java"}
    </span>
    <span>{"PostgreSQL"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Built order processing, employee management, and reporting with Java and PostgreSQL. Designed online ordering and self service kiosk interfaces using TypeScript."}
    </p>
    </details>
    </article>
    </div>
    <div className="empty-state" hidden id="project-empty">{"No matching projects. "}<button id="clear-projects">{"Reset filters"}
    </button>
    </div>
    </section>
  );
}
