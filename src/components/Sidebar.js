// src/components/Sidebar.js
import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, MapPinIcon } from './Icons';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* ── Hero ── */}
      <div className="sidebar__hero">
        <div className="sidebar__hero-bg" />

        <div className="sidebar__avatar-wrap">
          <div className="sidebar__avatar">IS</div>
          <div className="sidebar__avatar-ring" />
          <span className="sidebar__status" title="Open to opportunities" />
        </div>

        <h3 className="sidebar__name">Ishani Singh</h3>
        <p className="sidebar__tagline">Web Developer · ML Enthusiast</p>
      </div>

      {/* ── Body ── */}
      <div className="sidebar__body">

        {/* Quick About */}
        <div className="sidebar__section">
          <p className="sidebar__section-label">About</p>
          <p className="sidebar__bio">
            Computer Science student passionate about full-stack development,
            machine learning, and building intuitive digital experiences.
          </p>
        </div>

        <div className="sidebar__divider" />

        {/* Contact */}
        <div className="sidebar__section">
          <p className="sidebar__section-label">Contact</p>
          <div className="sidebar__contact">
            <div className="sidebar__contact-row">
              <span className="sidebar__contact-ico"><MailIcon /></span>
              <a href="mailto:ishani.s519@gmail.com" className="sidebar__contact-val">
                ishani.s519@gmail.com
              </a>
            </div>
            <div className="sidebar__contact-row">
              <span className="sidebar__contact-ico"><MailIcon /></span>
              <a href="mailto:se23ucse078@mahindrauniversity.edu.in" className="sidebar__contact-val">
                se23ucse078@mahindrauniversity.edu.in
              </a>
            </div>
            <div className="sidebar__contact-row">
              <span className="sidebar__contact-ico"><PhoneIcon /></span>
              <a href="tel:6309476360" className="sidebar__contact-val">
                +91 6309476360
              </a>
            </div>
            <div className="sidebar__contact-row">
              <span className="sidebar__contact-ico"><MapPinIcon /></span>
              <span className="sidebar__contact-val">Hyderabad, India</span>
            </div>
          </div>
        </div>

        <div className="sidebar__divider" />

        {/* Social */}
        <div className="sidebar__section">
          <p className="sidebar__section-label">Social</p>
          <div className="sidebar__socials">
            <a
              href="https://github.com/I-S2506"
              target="_blank"
              rel="noreferrer"
              className="sidebar__soc-btn"
              aria-label="GitHub"
            >
              <GithubIcon /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ishani-singh-375b9b333/"
              target="_blank"
              rel="noreferrer"
              className="sidebar__soc-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </div>

      </div>
    </aside>
  );
}
