import Image from "next/image";
import { FaAward, FaBrain, FaCertificate, FaNetworkWired, FaShieldAlt, FaTrophy } from "react-icons/fa";
import { academicRecord } from "../data";

export default function Journey() {
  return (
    <section className="panel" hidden id="resume">
    <h2>{"Education & experience"}
    </h2>
    <p>{"Academic background, industry experience, and credentials."}
    </p>
    <div className="section-title" data-journey-section="education">
    <h3>{"Education"}
    </h3>
    </div>
    <div className="timeline" data-journey-section="education">
    <article className="entry" data-journey-target="graduate" tabIndex={-1}>
    <div className="date">{"GRADUATE · EXPECTED MAY 2027"}
    </div>
    <div className="journey-organization"><Image className="organization-logo tamu-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/organizations/tamu.png`} alt="" width={64} height={64} /><div className="journey-organization-copy"><h3>{"Fast Track Master of Computer Science"}</h3><p>{`Texas A&M University · Graduate GPA: ${academicRecord.graduateGpa} / 4.00`}</p></div></div>
    </article>
    <article className="entry" data-journey-target="undergraduate" tabIndex={-1}>
    <div className="date">{"UNDERGRADUATE · MAY 2026"}
    </div>
    <div className="journey-organization"><Image className="organization-logo tamu-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/organizations/tamu.png`} alt="" width={64} height={64} /><div className="journey-organization-copy"><h3>{"B.S. in Computer Science"}</h3><p>{`Texas A&M University · Cybersecurity minor · Summa Cum Laude · GPA: ${academicRecord.undergraduateGpa} / 4.00`}</p></div></div>
    </article>
    </div>
    <div className="section-title" data-journey-section="experience">
    <h3>{"Experience"}
    </h3>
    </div>
    <div className="timeline" data-journey-section="experience">
    <article className="entry">
    <div className="date">{"MAY TO AUG 2026"}
    </div>
    <div className="journey-organization"><Image className="organization-logo workday-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/organizations/workday.svg`} alt="" width={64} height={64} unoptimized /><div className="journey-organization-copy"><h3>{"Cybersecurity Engineer Intern"}</h3><p>{"Workday · Pleasanton, CA"}</p></div></div>
    <div aria-label="Workday internship results" className="work-metrics">
    <div>
    <strong>{"~80%"}
    </strong>
    <span>{"Less manual search time"}
    </span>
    </div>
    <div>
    <strong>{"~70%"}
    </strong>
    <span>{"Faster vendor reviews"}
    </span>
    </div>
    <div>
    <strong>{"50,000+"}
    </strong>
    <span>{"Assets analyzed"}
    </span>
    </div>
    </div>
    <ul className="achievements">
    <li>{"Developed a Model Context Protocol (MCP) server for an AI security hub, integrating 4+ enterprise security platforms, including OneTrust, RiskRecon, Proofpoint, and Valimail, to provide risk profiles through natural language queries."}
    </li>
    <li>{"Built concurrent security automation with custom caching, automated setup, and unit tests, achieving response times under one second and reducing manual dashboard search time by approximately 80%."}
    </li>
    <li>{"Developed a risk calculator for unsanctioned AI use, combining Zscaler risk scores, business justifications, compliance policies, and operational factors for executive governance reviews."}
    </li>
    <li>{"Built a vendor compliance review agent with Google Gemini Gems to assess SOC 2, ISO 27001, and penetration testing reports against security policies, making reviews approximately 70% faster."}
    </li>
    <li>{"Built an endpoint security agent using ServiceNow CMDB and Axonius data across more than 50,000 assets to detect asset drift, classify offline risk, and produce reconciled compliance reports."}
    </li>
    </ul>
    </article>
    <article className="entry">
    <div className="date">{"MAY TO AUG 2024"}
    </div>
    <div className="journey-organization"><Image className="organization-logo formosa-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/organizations/formosa.png`} alt="" width={64} height={64} /><div className="journey-organization-copy"><h3>{"System Software Security / Data Processing Intern"}</h3><p>{"Formosa Plastics Corporation · Point Comfort, TX"}</p></div></div>
    <ul className="achievements">
    <li>{"Improved server infrastructure and firewall security for incident prevention, monitoring, and resilience."}
    </li>
    <li>{"Migrated 10,000 or more datasets using SQL, encryption, access controls, and integrity checks."}
    </li>
    <li>{"Automated scheduling with audit logging and secure coding practices aligned with security frameworks."}
    </li>
    </ul>
    </article>
    <article className="entry">
    <div className="date">{"FALL 2022 TO PRESENT"}
    </div>
    <div className="journey-organization"><Image className="organization-logo tsa-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/organizations/tsa-shield.png`} alt="" width={64} height={64} /><div className="journey-organization-copy"><h3>{"Tech & Event Coordinator"}</h3><p>{"Taiwanese Student Association · Texas A&M University"}</p></div></div>
    <ul className="achievements">
    <li>{"Deployed and maintained the association website using HTML5 and JavaScript, including event information, access controls, and secure database management."}
    </li>
    </ul>
    </article>
    </div>
    <div className="section-title" data-journey-section="education">
    <h3>{"Relevant coursework"}
    </h3>
    </div>
    <div className="timeline" data-journey-section="education">
    <article className="entry">
    <h3 className="journey-entry-title"><FaShieldAlt aria-hidden="true" focusable="false" />{"Cybersecurity & systems"}
    </h3>
    <div className="tags">
    <span>{"Software Security"}
    </span>
    <span>{"Computer & Network Security"}
    </span>
    <span>{"Software Reverse Engineering"}
    </span>
    <span>{"Security of Embedded Systems"}
    </span>
    <span>{"Communications & Cryptography"}
    </span>
    <span>{"Cybersecurity Risk"}
    </span>
    <span>{"Cybersecurity Law & Policy"}
    </span>
    <span>{"Distributed Processing Systems"}
    </span>
    </div>
    </article>
    <article className="entry">
    <h3 className="journey-entry-title"><FaBrain aria-hidden="true" focusable="false" />{"AI & algorithms"}
    </h3>
    <div className="tags">
    <span>{"Machine Learning"}
    </span>
    <span>{"Artificial Intelligence"}
    </span>
    <span>{"Analysis of Algorithms"}
    </span>
    <span>{"Parallel Computing"}
    </span>
    <span>{"Database Systems"}
    </span>
    </div>
    </article>
    <article className="entry">
    <div className="date">{"FALL 2026"}
    </div>
    <h3 className="journey-entry-title"><FaNetworkWired aria-hidden="true" focusable="false" />{"Networks, information retrieval & security analytics"}
    </h3>
    <div className="tags">
    <span>{"Applied Network & Distributed Processing"}
    </span>
    <span>{"Information Storage & Retrieval"}
    </span>
    <span>{"Data Analytics for Cybersecurity"}
    </span>
    </div>
    </article>
    </div>
    <div className="section-title" data-journey-section="recognition">
    <h3>{"Recognition & certification"}
    </h3>
    </div>
    <div className="grid" data-journey-section="recognition">
    <article className="tile" data-journey-target="certification" tabIndex={-1}>
    <h3 className="journey-entry-title"><FaCertificate aria-hidden="true" focusable="false" />{"CompTIA Security+"}
    </h3>
    <p>{"CompTIA Security+ certified (SY0-701)."}
    </p>
    </article>
    <article className="tile" data-journey-target="showcase" tabIndex={-1}>
    <h3 className="journey-entry-title"><FaTrophy aria-hidden="true" focusable="false" />{"Engineering Project Showcase"}
    </h3>
    <p>{"Earned first place among more than 15 computer science teams for AttackLabs, an ARM64 binary exploitation learning platform that runs in the browser."}
    </p>
    </article>
    <article className="tile">
    <h3 className="journey-entry-title"><FaAward aria-hidden="true" focusable="false" />{"NobleReach Award"}
    </h3>
    <p>{"Received the NobleReach Award for AttackLabs at the Texas A&M Engineering Project Showcase in spring 2026."}
    </p>
    </article>
    </div>
    </section>
  );
}
