import Image from "next/image";

export function Header() { return (<header className="header">
    <a className="brand" data-home="" href="#home">
    <span className="mark">
    <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/branding/logo.png`} alt="" width={44} height={44} unoptimized />
    </span>
    <span>{"Poyi Ou"}
    </span>
    </a>
    <nav aria-label="Main navigation" className="nav">
    <button aria-current="page" className="active" data-tab="home">{"Overview"}
    </button>
    <button data-tab="projects">{"Work"}
    </button>
    <button data-tab="resume">{"Journey"}
    </button>
    <button data-tab="skills">{"Toolkit"}
    </button>
    </nav>
    <button className="launch" data-terminal="">{">_ Open terminal"}
    </button>
    </header>); }
export function Footer() { return (<footer className="footer">{"© Poyi Ou"}
    </footer>); }
