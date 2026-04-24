// src/pages/Projects.js
import React from 'react';
import { GithubIcon, ExternalLinkIcon, CodeIcon } from '../components/Icons';

const PROJECTS = [
  {
    id: 1,
    num: '01',
    tag: 'Full Stack',
    title: 'Hotel Management System',
    desc: `A full-stack hotel management platform for handling bookings, room allocation, 
  and guest records through an integrated system. Supports reservation workflows from 
  booking to checkout, including billing and history tracking. Designed with a structured 
  database and API layer to ensure reliable data handling, secure access, and efficient 
  hotel operations.`,
    tech: ['Node.js', 'Express', 'PostgreSQL', 'MySQL', 'JWT'],
    github: 'https://github.com/manognachalasani/hotelmgmt-wtw',
    color: '#c96a3a',
    bg: 'linear-gradient(135deg, #2a1a0e 0%, #1a1a0e 100%)',
    gradientOverlay: 'radial-gradient(circle at 80% 20%, rgba(201,106,58,0.4) 0%, transparent 60%)',
  },
  {
    id: 2,
    num: '02',
    tag: 'Fullstack · Marketplace',
    title: 'ItemLend',
    desc: `A peer-to-peer item lending and borrowing platform built for university students. 
  Users can list items they own, borrow from peers using a points-based currency, and manage 
  requests in real time. Features include a trust score system, KYC verification, wallet 
  management, live notifications via Socket.io, and an in-app negotiation chat.`,
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/manognachalasani/lending-system',
    color: '#5B6CFF',
    bg: 'linear-gradient(135deg, #0e0f1a 0%, #0a0a14 100%)',
    gradientOverlay: 'radial-gradient(circle at 20% 80%, rgba(91,108,255,0.4) 0%, transparent 60%)',
  },
  {
    id: 3,
    num: '03',
    tag: 'Simulation · Network Science',
    title: 'Digital Stress Contagion Simulator',
    desc: `Agent-based simulation modeling how digital stress spreads through student 
  social networks. Synthetic agents are grouped into 5 behavioral personas, connected 
  via a homophily-driven graph, and evolved over 30 days using a peer-influence stress 
  equation. Includes an interactive Gradio dashboard to tune parameters and test 
  influencer-targeted interventions.`,
    tech: ['Python', 'NumPy', 'Pandas', 'Gradio', 'Seaborn'],
    github: 'https://github.com/amitverma-cf/sc-digital-contagion-simulator',
    color: '#7c3ac9',
    bg: 'linear-gradient(135deg, #180a2a 0%, #0e0a1a 100%)',
    gradientOverlay: 'radial-gradient(circle at 80% 80%, rgba(124,58,201,0.4) 0%, transparent 60%)',
  },
  {
    id: 4,
    num: '04',
    tag: 'ML · Data Science',
    title: 'Predictive Maintenance System',
    desc: `Developed a hybrid predictive maintenance system using NASA's CMAPSS dataset to model aircraft engine degradation. Implemented K-Means clustering to define health stages, followed by Random Forest and XGBoost for stage classification, and regression models to predict remaining useful life. Integrated a risk scoring mechanism combining failure probability and time-to-failure to prioritize maintenance decisions.`,
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    github: 'https://github.com/himasree-d/Predictive-Maintenance-System',
    color: '#3ac9a8',
    bg: 'linear-gradient(135deg, #0a2a24 0%, #0a1a18 100%)',
    gradientOverlay: 'radial-gradient(circle at 30% 70%, rgba(58,201,168,0.4) 0%, transparent 60%)',
  },
];

export default function Projects() {
  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <h1>Projects</h1>
        <p>A curated selection of things I've built — from web platforms to simulations.</p>
      </div>

      {/* Cards grid */}
      <div className="projects-page-grid">
        {PROJECTS.map((p, i) => (
          <article
            className="proj-page-card fade-up"
            key={p.id}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Banner */}
            <div
              className="proj-page-card__banner"
              style={{ background: p.bg }}
            >
              <div style={{
                position: 'absolute', inset: 0,
                background: p.gradientOverlay
              }} />
              <span className="proj-page-card__banner-num">{p.num}</span>
              <div className="proj-page-card__banner-icon">
                <CodeIcon />
              </div>
            </div>

            {/* Body */}
            <div className="proj-page-card__body">
              <span className="proj-page-card__tag">{p.tag}</span>
              <h2 className="proj-page-card__title">{p.title}</h2>
              <p className="proj-page-card__desc">{p.desc}</p>

              <div className="proj-page-card__footer">
                <div className="proj-page-card__tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-page-card__gh"
                  aria-label={`View ${p.title} on GitHub`}
                >
                  <GithubIcon /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <footer className="footer">
        © 2026 <span>Ishani Singh</span> Portfolio
      </footer>
    </>
  );
}
