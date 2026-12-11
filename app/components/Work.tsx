import type React from "react";

export default function Work() {
  return (
    <section className="panel" hidden id="projects">
    <h2>{"Selected work"}
    </h2>
    <p>{"Security, networking and software projects. Choose a category to explore."}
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
    <p>{"ARM64 CTF learning platform in the browser for memory corruption training."}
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
    <p>{"Developed ARM64 challenges covering buffer overflows, stack canaries, return oriented programming and reverse shells. Built secure challenge environments with authentication and access controls. The project earned first place among more than 15 CS teams and the NobleReach Award."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="GameBox" data-order="1">
    <div className="category">{"02 / SOFTWARE · INFORMATION RETRIEVAL"}
    </div>
    <h3>{"GameBox"}
    </h3>
    <p>{"Game discovery platform with a complete frontend and backend with hybrid personalized recommendations, search, and social features."}
    </p>
    <div className="tags">
    <span>{"Next.js"}
    </span>
    <span>{"Flask"}
    </span>
    <span>{"PostgreSQL"}
    </span>
    </div>
    <details>
    <summary>{"Project notes"}
    </summary>
    <p>{"Combines recommendations based on preferences and collaborative filtering between users and between items. Includes BM25 search, discovery of similar games and group recommendations. Built with Next.js, Flask and PostgreSQL."}
    </p>
    </details>
    </article>
    <article className="project" data-category="network" data-name="Concurrent traceroute" data-order="2">
    <div className="category">{"03 / NETWORKING"}
    </div>
    <h3>{"Concurrent traceroute"}
    </h3>
    <p>{"Windows network path discovery using concurrent probes, adaptive retransmission, and DNS resolution."}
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
    <p>{"Implemented concurrent TTL probes, reverse DNS lookups, RTT measurement and adaptive retransmission in C++ on Windows."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security" data-name="LuckyCat malware analysis" data-order="3">
    <div className="category">{"04 / SECURITY ANALYSIS"}
    </div>
    <h3>{"LuckyCat malware analysis"}
    </h3>
    <p>{"Reverse engineering report investigating command and control behavior and techniques for evading analysis."}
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
    <p>{"Used Ghidra, Wireshark and ProcMon to investigate command and control traffic, anti-analysis behavior and system reconnaissance. Classified the malware as a remote access Trojan and proposed remediation steps."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security software" data-name="Bookstore application" data-order="4">
    <div className="category">{"05 / SECURE SOFTWARE"}
    </div>
    <h3>{"Bookstore application"}
    </h3>
    <p>{"Desktop application with REST APIs, access based on user roles, password hashing, and session management."}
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
    <p>{"Built a Java and Python REST backend with MySQL, role based access control, password hashing and session management. Added order processing, book management and email notifications, with input validation to help prevent SQL injection."}
    </p>
    </details>
    </article>
    <article className="project" data-category="security" data-name="Cybersecurity risk assessment" data-order="5">
    <div className="category">{"06 / SECURITY RISK"}
    </div>
    <h3>{"Cybersecurity risk assessment"}
    </h3>
    <p>{"Academic case study applying NIST and FedRAMP concepts to a risk register and recommendations."}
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
    <p>{"Led a team assessment using NIST and FedRAMP frameworks, considering operational, financial, supply chain and compliance impacts. Developed a risk register and presented recommendations."}
    </p>
    </details>
    </article>
    <article className="project" data-category="network" data-name="Aggie Shell" data-order="6">
    <div className="category">{"07 / SYSTEMS"}
    </div>
    <h3>{"Aggie Shell"}
    </h3>
    <p>{"Unix command interpreter implementing pipes, process control, and job management."}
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
    <p>{"Implemented shell features including pipelines, process control and job management."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="Travel Assistant LINE Bot" data-order="7">
    <div className="category">{"08 / AI APPLICATION"}
    </div>
    <h3>{"Travel Assistant LINE Bot"}
    </h3>
    <p>{"Travel recommendation assistant using Python, retrieval augmented generation, and external APIs."}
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
    <p>{"Used Python, machine learning and retrieval augmented generation for travel recommendations and itinerary planning. Integrated APIs and datasets with automated CI/CD pipelines."}
    </p>
    </details>
    </article>
    <article className="project" data-category="software" data-name="Panda Express POS system" data-order="8">
    <div className="category">{"09 / SOFTWARE"}
    </div>
    <h3>{"Panda Express POS system"}
    </h3>
    <p>{"Academic point of sale application using Java and PostgreSQL."}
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
    <p>{"Built cashier and manager functions in Java and PostgreSQL for orders, employee management and reporting. Designed online ordering and self service kiosk interfaces using TypeScript."}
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
