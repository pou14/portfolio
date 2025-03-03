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

      {/* Page Sections */}
      <section id="home" className="scroll-animate">
        <h1>Welcome to the Home Page</h1>
      </section>

      <section id="aboutMe" className="scroll-animate">
        <h2>About Me</h2>
        <p>This is the about me section.</p>
      </section>

      <section id="experience" className="scroll-animate">
        <h2>Experience</h2>
        <p>This is the experience section.</p>
      </section>

      <section id="projects" className="scroll-animate">
        <h2>Projects</h2>
        <p>This is the projects section.</p>
      </section>
    </div>
  );
}