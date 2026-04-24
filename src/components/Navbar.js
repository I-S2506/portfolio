// src/components/Navbar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <NavLink to="/" className="navbar__logo">
          Ishani Singh
          <span className="navbar__logo-pip" />
        </NavLink>

        {/* Nav links */}
        <ul className="navbar__links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>Projects</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
        </ul>

        {/* Social icons */}
        <div className="navbar__cta">
          <div className="navbar__socials">
            <a
              href="https://github.com/I-S2506"
              target="_blank"
              rel="noreferrer"
              className="navbar__social-icon"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/ishani-singh-375b9b333/"
              target="_blank"
              rel="noreferrer"
              className="navbar__social-icon"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}