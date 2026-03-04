
import { useState } from 'react';
import { useReveal } from '../hooks.js';
import { PROJECTS } from '../data.js';
import { GH, ExtIco } from '../icons.js';

const FILTERS = [['all','All Projects'],['ai','AI / ML'],['security','Security'],['web','Web']];

function ProjectCard({ p, i }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal reveal--d${(i % 4) + 1}`}>
      <article className="project-card">
        <div className="project-card__top">
          <span className="project-card__num">// {p.id}</span>
          <div className="project-card__links">
            <a href={p.gh} className="icon-btn" title="GitHub"><GH /></a>
            {p.demo && <a href={p.demo} className="icon-btn" title="Live Demo"><ExtIco /></a>}
          </div>
        </div>
        <h3 className="project-card__title">{p.title}</h3>
        <p className="project-card__desc">{p.desc}</p>
        <ul className="project-card__feats">
          {p.feats.map(f => (
            <li key={f}><span className="feat-arrow">▸</span>{f}</li>
          ))}
        </ul>
        <div className="project-card__tech">
          {p.tech.map(t => <span key={t} className="tech-chip">{t}</span>)}
        </div>
        <p className="project-card__impact">{p.impact}</p>
      </article>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = PROJECTS.filter(p => filter === 'all' || p.cat.includes(filter));

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <p className="section__label">03 — Featured Projects</p>
        <h2 className="section__title">What I&apos;ve Built</h2>

        <div className="filter-bar">
          {FILTERS.map(([val, label]) => (
            <button
              key={val}
              className={`filter-chip${filter === val ? ' filter-chip--active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {visible.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
