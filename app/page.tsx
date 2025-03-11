'use client';

import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'; 
import { useScrollAnimation } from '../hooks/scrollAnimation';

export default function Home() {
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  // Apply scroll animation to specific sections
  useScrollAnimation(".scroll-animate");

  // Add a separate effect for menu animations when it becomes visible
  useEffect(() => {
    if (menuVisible) {
      // Small delay to ensure menu transition happens first
      const timer = setTimeout(() => {
        const menuElements = document.querySelectorAll('.menu .scroll-animate');
        menuElements.forEach(el => {
          el.classList.add('animate-in');
        });
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      // Reset animations when menu closes
      const timer = setTimeout(() => {
        const menuElements = document.querySelectorAll('.menu .scroll-animate');
        menuElements.forEach(el => {
          el.classList.remove('animate-in');
        });
      }, 400);
    }
  }, [menuVisible]);

  return (
    <div className="relative">
      {/* Menu Overlay with Blur Effect */}
      <div
        className={`menu-overlay ${menuVisible ? 'open' : ''}`}
        onClick={toggleMenu}
      ></div>

      {/* Top right button */}
      <button
        className="menu-toggle-btn"
        onClick={toggleMenu}
      >
        {menuVisible ? (
          <span className="close-icon">×</span>
        ) : (
          <span className="close-icon">☰</span>
        )}
      </button>

      {/* Sliding Menu */}
      <div className={`menu ${menuVisible ? 'open' : ''}`}>
        <div className="menu-content">
          {/* Left side for social media */}
          <div className="menu-column">
            <h2 className="menu-heading scroll-animate">SOCIAL</h2>
            <div className="social-links">
              <a href="https://github.com/pou14" target="_blank" rel="noopener noreferrer" className="scroll-animate">
                <FaGithub className="social-icon" /> Github
              </a>
              <a href="https://www.linkedin.com/in/pou14/" target="_blank" rel="noopener noreferrer" className="scroll-animate">
                <FaLinkedin className="social-icon" /> Linkedin
              </a>
              <a href="https://www.instagram.com/poyi.ouo/" target="_blank" rel="noopener noreferrer" className="scroll-animate">
                <FaInstagram className="social-icon" /> Instagram
              </a>
            </div>
          </div>

          {/* Right side for navigation */}
          <div className="menu-column">
            <h2 className="menu-heading scroll-animate">MENU</h2>
            <ul className="menu-nav">
              <li className="scroll-animate">
                <span className="indicator orange"></span>
                <a href="#home" onClick={toggleMenu}>Home</a>
              </li>
              <li className="scroll-animate">
                <span className="indicator yellow"></span>
                <a href="#aboutMe" onClick={toggleMenu}>About Me</a>
              </li>
              <li className="scroll-animate">
                <span className="indicator blue"></span>
                <a href="#myStack" onClick={toggleMenu}>My Stack</a>
              </li>
              <li className="scroll-animate">
                <span className="indicator teal"></span>
                <a href="#experience" onClick={toggleMenu}>Experience</a>
              </li>
              <li className="scroll-animate">
                <span className="indicator purple"></span>
                <a href="#projects" onClick={toggleMenu}>Projects</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom contact section */}
        <div className="contact-section scroll-animate">
          <h2 className="menu-heading" style={{ marginBottom: '1rem' }}>GET IN TOUCH</h2>
          <a href="mailto:poyiou814@gmail.com">poyiou814@gmail.com</a>
        </div>
      </div>

      {/* Page Sections with Split Layout */}
      
      {/* Home Section - Split Layout */}
      <section id="home" className="scroll-animate split-section">
        <div className="split-container">
          <div className="split-left">
            <h1>Poyi Ou</h1>
            <h3>Frontend Developer</h3>
          </div>
          <div className="split-right">
            <p>Welcome to my portfolio. I'm passionate about creating beautiful, responsive web experiences.</p>
          </div>
        </div>
      </section>

      {/* About Me Section - Split Layout */}
      <section id="aboutMe" className="scroll-animate split-section">
        <div className="split-container">
          <div className="split-left">
            <h2>About Me</h2>
            <p>A brief introduction about myself and my journey.</p>
          </div>
          <div className="split-right">
            <p>I am a frontend developer with a passion for creating intuitive and engaging user experiences. I have experience working with React, Next.js, and various other modern web technologies.</p>
            <p>When I'm not coding, I enjoy [your hobbies/interests].</p>
          </div>
        </div>
      </section>

{/* My Stack Section - Left titles, right content */}
<section id="myStack" className="scroll-animate split-section">
  <div className="split-container">
    <div className="split-left">
      <h2>My Stack</h2>
      <p>Technologies and tools I use daily</p>
      
      {/* Left side titles */}
      <div className="stack-categories-titles">
        <div className="category-title-left">
          <span className="category-indicator blue"></span>
          <h3>FRONTEND</h3>
        </div>
        
        <div className="category-title-left">
          <span className="category-indicator green"></span>
          <h3>BACKEND</h3>
        </div>
        
        <div className="category-title-left">
          <span className="category-indicator orange"></span>
          <h3>DATABASE</h3>
        </div>
        
        <div className="category-title-left">
          <span className="category-indicator purple"></span>
          <h3>TOOLS</h3>
        </div>
      </div>
    </div>
    
    <div className="split-right">
      {/* Right side content boxes */}
      <div className="stack-categories">
        {/* Frontend category content */}
        <div className="stack-category-content frontend-category scroll-animate">
          <div className="category-content">
            <div className="stack-items">
              <div className="stack-item">
                <img src="/logos/react.svg" alt="React" className="tech-logo" />
                React
              </div>
              <div className="stack-item">
                <img src="/logos/typescript.svg" alt="TypeScript" className="tech-logo" />
                TypeScript
              </div>
              <div className="stack-item">
                <img src="/logos/nextjs.svg" alt="Next.js" className="tech-logo" />
                Next.js
              </div>
              <div className="stack-item">
                <img src="/logos/javascript.svg" alt="JavaScript" className="tech-logo" />
                JavaScript
              </div>
              <div className="stack-item">
                <img src="/logos/css.svg" alt="CSS" className="tech-logo" />
                CSS
              </div>
              <div className="stack-item">
                <img src="/logos/html.svg" alt="HTML" className="tech-logo" />
                HTML
              </div>
            </div>
          </div>
        </div>
        
        {/* Backend category content */}
        <div className="stack-category-content backend-category scroll-animate">
          <div className="category-content">
            <div className="stack-items">
              <div className="stack-item">
                <img src="/logos/nodejs.svg" alt="Node.js" className="tech-logo" />
                Node.js
              </div>
              <div className="stack-item">
                <img src="/logos/nestjs.svg" alt="Nest.js" className="tech-logo" />
                Nest.js
              </div>
              <div className="stack-item">
                <img src="/logos/express.svg" alt="Express" className="tech-logo" />
                Express
              </div>
              <div className="stack-item">
                <img src="/logos/python.svg" alt="Python" className="tech-logo" />
                Python
              </div>
            </div>
          </div>
        </div>
        
        {/* Database category content */}
        <div className="stack-category-content database-category scroll-animate">
          <div className="category-content">
            <div className="stack-items">
              <div className="stack-item">
                <img src="/logos/mongodb.svg" alt="MongoDB" className="tech-logo" />
                MongoDB
              </div>
              <div className="stack-item">
                <img src="/logos/postgresql.svg" alt="PostgreSQL" className="tech-logo" />
                PostgreSQL
              </div>
              <div className="stack-item">
                <img src="/logos/mysql.svg" alt="MySQL" className="tech-logo" />
                MySQL
              </div>
            </div>
          </div>
        </div>
        
        {/* Tools category content */}
        <div className="stack-category-content tools-category scroll-animate">
          <div className="category-content">
            <div className="stack-items">
              <div className="stack-item">
                <img src="/logos/git.svg" alt="Git" className="tech-logo" />
                Git
              </div>
              <div className="stack-item">
                <img src="/logos/docker.svg" alt="Docker" className="tech-logo" />
                Docker
              </div>
              <div className="stack-item">
                <img src="/logos/figma.svg" alt="Figma" className="tech-logo" />
                Figma
              </div>
              <div className="stack-item">
                <img src="/logos/vscode.svg" alt="VS Code" className="tech-logo" />
                VS Code
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Experience Section - Vertical Layout */}
      <section id="experience" className="scroll-animate vertical-section">
        <h2>Experience</h2>
        <div className="timeline">
          <div className="timeline-item scroll-animate">
            <div className="timeline-marker teal"></div>
            <div className="timeline-content">
              <h3>Senior Frontend Developer</h3>
              <h4>Company Name | 2022 - Present</h4>
              <p>Led development of responsive web applications using React and Next.js. Implemented modern UI/UX designs and optimized performance.</p>
            </div>
          </div>
          
          <div className="timeline-item scroll-animate">
            <div className="timeline-marker teal"></div>
            <div className="timeline-content">
              <h3>Frontend Developer</h3>
              <h4>Previous Company | 2020 - 2022</h4>
              <p>Developed and maintained client-facing applications. Collaborated with designers to implement responsive interfaces.</p>
            </div>
          </div>
          
          <div className="timeline-item scroll-animate">
            <div className="timeline-marker teal"></div>
            <div className="timeline-content">
              <h3>Junior Web Developer</h3>
              <h4>First Company | 2018 - 2020</h4>
              <p>Assisted in developing web applications and websites. Learned and implemented modern frontend technologies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Vertical Layout */}
      <section id="projects" className="scroll-animate vertical-section">
        <h2>Projects</h2>
        <div className="projects-container">
          <div className="project-card scroll-animate">
            <h3>Project Name 1</h3>
            <p>A brief description of the project, technologies used, and your role in the development.</p>
            <div className="project-links">
              <a href="#" target="_blank" rel="noopener noreferrer">View Demo</a>
              <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          
          <div className="project-card scroll-animate">
            <h3>Project Name 2</h3>
            <p>A brief description of the project, technologies used, and your role in the development.</p>
            <div className="project-links">
              <a href="#" target="_blank" rel="noopener noreferrer">View Demo</a>
              <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          
          <div className="project-card scroll-animate">
            <h3>Project Name 3</h3>
            <p>A brief description of the project, technologies used, and your role in the development.</p>
            <div className="project-links">
              <a href="#" target="_blank" rel="noopener noreferrer">View Demo</a>
              <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}