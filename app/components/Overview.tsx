import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { academicRecord } from "../data";

export default function Overview() {
  return (
    <section className="panel" id="home">
    <div className="hero">
    <div>
    <div className="eyebrow">{"TEXAS A&M UNIVERSITY / COMPUTER SCIENCE"}
    </div>
    <h1>{"Howdy, I'm"}<br />
    <em>{"Poyi Ou."}
    </em>
    </h1>
    <p className="lede">{"I enjoy understanding how systems work and building tools to make them more secure. My interests include cybersecurity, computer networking, and software engineering."}
    </p>
    <p>{"I am a Master of Computer Science student at Texas A&M University and a former Cybersecurity Engineer Intern at Workday. I am certified in CompTIA Security+."}
    </p>
    <div className="hero-links">
    <button className="primary" data-go="projects">{"Explore my work ↗"}
    </button>
    <button data-go="resume">{"Experience & education"}
    </button>
    </div>
    <div className="social">
    <a href="https://github.com/pou14" rel="noopener noreferrer" target="_blank"><FaGithub aria-hidden="true" />{"GitHub ↗"}
    </a>
    <a href="https://www.linkedin.com/in/pou14/" rel="noopener noreferrer" target="_blank"><FaLinkedin aria-hidden="true" />{"LinkedIn ↗"}
    </a>
    <a href="mailto:poyiou814@gmail.com"><FaEnvelope aria-hidden="true" />{"Email ↗"}</a>
    </div>
    </div>
    <div className="terminal" id="terminal">
    <div className="termbar">
    <div className="termbar-left">
    <span aria-hidden="true" className="window-icon">
    <i>
    </i>
    <i>
    </i>
    <i>
    </i>
    </span>
    <span>{"pou14 : portfolio"}
    </span>
    </div>
    <button id="reset" type="button">{"Reset"}
    </button>
    </div>
    <div className="term-body">
    <div aria-label="Terminal output" aria-live="polite" className="output" id="output" role="log">
    </div>
    <form id="terminal-form">
    <label htmlFor="command">{"poyi:~$"}
    </label>
    <input aria-label="Terminal command" autoComplete="off" id="command" maxLength={160} placeholder="Type a command…" spellCheck="false" />
    <button type="submit">{"Run ↵"}
    </button>
    </form>
    <div aria-label="Quick commands" className="shortcuts">
    <button data-cmd="help">{"help"}
    </button>
    <button data-cmd="cat education.txt">{"GPA"}
    </button>
    <button data-cmd="ls projects">{"projects"}
    </button>
    <button data-cmd="experience">{"experience"}
    </button>
    <button data-cmd="awards">{"awards"}
    </button>
    <button data-cmd="clear">{"clear"}
    </button>
    </div>
    <div className="term-hint">{"↑ ↓ history · Tab autocomplete · Enter run · Local simulation"}
    </div>
    </div>
    </div>
    </div>
    <div aria-label="Academic highlights" className="metrics">
    <button aria-label={`${academicRecord.graduateGpa} Graduate GPA Master of Computer Science. View graduate education on Journey`}  className="metric" data-jump="graduate" type="button">
    <strong>{academicRecord.graduateGpa}
    </strong>
    <span>{"Graduate GPA"}
    </span>
    <small>{"Master of Computer Science"}
    </small>
    <span className="metric-destination" aria-hidden="true">{"View on Journey →"}</span>
    <span aria-hidden="true" className="metric-arrow">{"↗"}
    </span>
    </button>
    <button aria-label={`${academicRecord.undergraduateGpa} Undergraduate GPA Summa Cum Laude. View undergraduate education on Journey`}  className="metric" data-jump="undergraduate" type="button">
    <strong>{academicRecord.undergraduateGpa}
    </strong>
    <span>{"Undergraduate GPA"}
    </span>
    <small>{"Summa Cum Laude · B.S."}
    </small>
    <span className="metric-destination" aria-hidden="true">{"View on Journey →"}</span>
    <span aria-hidden="true" className="metric-arrow">{"↗"}
    </span>
    </button>
    <button aria-label="First place at the Engineering Project Showcase and NobleReach Award. View showcase recognition on Journey" className="metric" data-jump="showcase" type="button">
    <strong>{"1st"}
    </strong>
    <span>{"Engineering Project Showcase"}
    </span>
    <small>{"First place · NobleReach Award"}
    </small>
    <span className="metric-destination" aria-hidden="true">{"View on Journey →"}</span>
    <span aria-hidden="true" className="metric-arrow">{"↗"}
    </span>
    </button>
    <button aria-label="CompTIA Security+ certification, SY0-701. View certification on Journey" className="metric" data-jump="certification" type="button">
    <strong>{"Security+"}
    </strong>
    <span>{"CompTIA Certification"}
    </span>
    <small>{"SY0-701"}
    </small>
    <span className="metric-destination" aria-hidden="true">{"View on Journey →"}</span>
    <span aria-hidden="true" className="metric-arrow">{"↗"}
    </span>
    </button>
    </div>
    <div className="section-title">
    <h3>{"Selected work"}
    </h3>
    <button data-go="projects">{"All projects ↗"}
    </button>
    </div>
    <div className="featured">
    <article className="feature">
    <span className="num">{"01 / SECURITY"}
    </span>
    <h3>{"AttackLabs"}
    </h3>
    <p>{"An ARM64 capture the flag platform for learning binary exploitation, awarded first place at the Engineering Project Showcase."}
    </p>
    <button data-project="AttackLabs">{"Explore project ↗"}
    </button>
    </article>
    <article className="feature">
    <span className="num">{"02 / SOFTWARE + AI"}
    </span>
    <h3>{"GameBox"}
    </h3>
    <p>{"A game discovery platform with personalized recommendations."}
    </p>
    <button data-project="GameBox">{"Explore project ↗"}
    </button>
    </article>
    <article className="feature">
    <span className="num">{"03 / FULL STACK"}
    </span>
    <h3>{"Delay Queen"}
    </h3>
    <p>{"A private flight diary with interactive maps, delay analytics and annual reports."}
    </p>
    <button data-project="Delay Queen">{"Explore project ↗"}
    </button>
    </article>
    </div>
</section>
  );
}
