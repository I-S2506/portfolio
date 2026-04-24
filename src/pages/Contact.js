// src/pages/Contact.js
import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from '../components/Icons';

const CONTACT_METHODS = [
  {
    id: 'email-personal',
    icon: <MailIcon />,
    label: 'Personal Email',
    value: 'ishani.s519@gmail.com',
    sub: 'Best for general inquiries',
    href: 'mailto:ishani.s519@gmail.com',
    cta: 'Send an email',
    color: '#c96a3a',
    pale: '#f5e8df',
  },
  {
    id: 'email-college',
    icon: <MailIcon />,
    label: 'College Email',
    value: 'se23ucse078@mahindrauniversity.edu.in',
    sub: 'For academic / institutional contact',
    href: 'mailto:se23ucse078@mahindrauniversity.edu.in',
    cta: 'Send an email',
    color: '#3a7fc9',
    pale: '#deeaf5',
  },
  {
    id: 'phone',
    icon: <PhoneIcon />,
    label: 'Phone',
    value: '+91 6309476360',
    sub: 'Available Mon – Fri, 10am – 6pm IST',
    href: 'tel:+916309476360',
    cta: 'Call now',
    color: '#3ac98a',
    pale: '#def5ec',
  },
  {
    id: 'github',
    icon: <GithubIcon />,
    label: 'GitHub',
    value: 'github.com/ishanisingh',
    sub: 'Browse more of my work',
    href: 'https://github.com/I-S2506',
    cta: 'View profile',
    color: '#1a1917',
    pale: '#ededeb',
  },
  {
    id: 'linkedin',
    icon: <LinkedinIcon />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/ishanisingh',
    sub: 'Let\'s connect professionally',
    href: 'https://www.linkedin.com/in/ishani-singh-375b9b333/',
    cta: 'Connect',
    color: '#0a66c2',
    pale: '#ddeaf8',
  },
];

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function Contact() {
  return (
    <div className="contact-page">

      {/* ── Hero ── */}
      <div className="contact-hero fade-up">
        <p className="contact-hero__eyebrow">Get in touch</p>
        <h1 className="contact-hero__heading">Let's talk.</h1>
        <p className="contact-hero__sub">
          Whether you have a project in mind, a question, or just want to say hi —
          I'm always happy to connect. Pick whatever channel works best for you.
        </p>
      </div>

      {/* ── Cards grid ── */}
      <div className="contact-grid">
        {CONTACT_METHODS.map((m, i) => (
          <a
            key={m.id}
            href={m.href}
            target={m.href.startsWith('http') ? '_blank' : '_self'}
            rel={m.href.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="contact-card fade-up"
            style={{ animationDelay: `${0.08 + i * 0.07}s` }}
          >
            {/* Colour strip */}
            <span
              className="contact-card__strip"
              style={{ background: m.color }}
            />

            {/* Icon */}
            <span
              className="contact-card__icon"
              style={{ background: m.pale, color: m.color }}
            >
              {m.icon}
            </span>

            {/* Text */}
            <div className="contact-card__body">
              <span className="contact-card__label">{m.label}</span>
              <span className="contact-card__value">{m.value}</span>
              <span className="contact-card__sub">{m.sub}</span>
            </div>

            {/* CTA arrow */}
            <span className="contact-card__cta" style={{ color: m.color }}>
              {m.cta} <ArrowIcon />
            </span>
          </a>
        ))}
      </div>

      {/* ── Availability banner ── */}
      <div className="contact-avail fade-up" style={{ animationDelay: '0.5s' }}>
        <span className="contact-avail__dot" />
        <p>
          <strong>Currently open</strong> to internships, part-time roles, and
          interesting freelance projects.
        </p>
      </div>

      <footer className="footer">
        © 2026 <span>Ishani Singh</span> Portfolio
      </footer>
    </div>
  );
}