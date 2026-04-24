// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Sidebar from '../components/Sidebar';
import {
  UserIcon, StarIcon, FileIcon,
  ArrowRightIcon, MailIcon, BeakerIcon,
} from '../components/Icons';
import profile from './ishani_singh.jpeg';

const RESEARCH_INTERESTS = [
  {
    title: 'Machine Learning & Predictive Systems',
    color: '#7c3ac9',
    desc: 'Exploring how ML pipelines can model real-world degradation and failure patterns — from clustering-based health staging to regression models for predicting remaining useful life in complex systems.',
    tags: ['Predictive Maintenance', 'Asset Health', 'Remaining Useful Life', 'Fault Detection'],
  },
  {
    title: 'Full-Stack & Human-Centred Interfaces',
    color: '#3ac98c',
    desc: 'Building intuitive interfaces that bridge complex back-end logic with clear, accessible user experiences — with a focus on clean design, responsive layouts, and usable software.',
    tags: ['Accessible UX', 'Responsive Design', 'API Integration', 'Component Architecture'],
  },
  {
    title: 'Data-Driven System Design',
    color: '#c96a3a',
    desc: 'Designing backend systems and APIs that are informed by data — combining structured storage, analytics, and intelligent risk scoring to support real-world operational decisions.',
    tags: ['Risk Scoring', 'Analytics Pipelines', 'Structured Storage'],
  },
    {
    title: 'Carbon Capture & Bio-Based Systems',
    color: '#c96a3a',
    desc: 'Exploring sustainable approaches such as CO₂ capture and algae-based systems, and how biological processes can be leveraged for carbon utilisation and environmental impact.',
    tags: ['CO₂ Capture', 'Algae Systems', 'Sustainability', 'Climate Tech'],
  },
];

const SKILL_CATEGORIES = [
  {
    label: 'Languages',
    color: '#c96a3a',
    skills: ['C', 'Python', 'Java', 'JavaScript'],
  },
  {
    label: 'Web',
    color: '#3a8cc9',
    skills: ['HTML', 'CSS', 'React', 'Node.js', 'Express'],
  },
  {
    label: 'Data & ML',
    color: '#7c3ac9',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow'],
  },
  {
    label: 'Databases',
    color: '#3ac98c',
    skills: ['SQL', 'MongoDB'],
  },
  {
    label: 'Tools',
    color: '#c9a83a',
    skills: ['Git', 'GitHub', 'Jupyter Notebook'],
  },
];

export default function Home() {
  return (
    <div className="layout">
      {/* ── Main column ── */}
      <main className="main">

        {/* ── About Me ── */}
        <Card
          icon={<UserIcon />}
          title="About Me"
        >
          <div className="about">
            <div className="about__image-wrap">
              <div className="about__avatar">
                <img
                  src={profile}
                  alt="Ishani Singh"
                  className="about__avatar-img"
                />
              </div>
              <span className="about__img-badge">CS Student</span>
            </div>
            <div className="about__content">
              <p className="about__label">Hello, I'm</p>
              <h1 className="about__name">Ishani Singh</h1>
              <p className="about__text">
                I'm a Computer Science student who enjoys building things and understanding
                how they work beneath the surface. I'm drawn to problems at the intersection
                of software and real-world impact — whether that's creating cleaner interfaces,
                designing efficient systems, or exploring how data can tell a story.
                <br /><br />
                I've worked across the stack — from crafting responsive UIs in React to building
                backend APIs and experimenting with machine learning models. I'm currently
                sharpening my skills in full-stack development and data science, always looking
                for projects that challenge me to think differently.
              </p>
              <div className="about__meta">
                <span className="about__meta-chip">
                  <MailIcon />
                  ishani.s519@gmail.com
                </span>
                <span className="about__meta-chip">
                  <StarIcon />
                  Open to internships
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* ── Research Interests ── */}
        <Card
          icon={<BeakerIcon />}
          title="Research Interests"
        >
          <div className="research-grid">
            {RESEARCH_INTERESTS.map((r) => (
              <div className="research-card" key={r.title} style={{ '--r-color': r.color }}>
                <div className="research-card__icon">{r.icon}</div>
                <div className="research-card__body">
                  <h3 className="research-card__title">{r.title}</h3>
                  <p className="research-card__desc">{r.desc}</p>
                  <div className="research-card__tags">
                    {r.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── Skills ── */}
        <Card
          icon={<StarIcon />}
          title="Skills"
        >
          <div className="skills-categories-grid">
            {SKILL_CATEGORIES.map((cat) => (
              <div className="skill-cat-card" key={cat.label} style={{ '--cat-color': cat.color }}>
                <div className="skill-cat-card__header">
                  <span className="skill-cat-card__emoji">{cat.emoji}</span>
                  <span className="skill-cat-card__label">{cat.label}</span>
                </div>
                <div className="skill-cat-card__pills">
                  {cat.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── Resume ── */}
        <Card
          icon={<FileIcon />}
          title="Resume"
        >
          <div className="resume-row">
            <div className="resume-text">
              <p>
                Want to know more about my academic background, technical experience, and
                achievements? My resume covers it all — from coursework to projects to
                open-source contributions.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div className="resume-decoration">
                <div className="resume-deco-bar" />
                <div className="resume-deco-bar" />
                <div className="resume-deco-bar" />
              </div>
              <a
                href="resume.pdf"
                download="Ishani_Singh_Resume.pdf"
                className="btn-primary"
              >
                Get Resume <ArrowRightIcon />
              </a>
            </div>
          </div>
        </Card>

      </main>

      {/* ── Sidebar ── */}
      <Sidebar />
    </div>
  );
}
