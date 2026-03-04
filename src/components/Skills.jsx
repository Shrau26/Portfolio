
import { useReveal } from '../hooks.js';
import { SKILLS } from '../data.js';

function SkillCard({ cat, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal reveal--d${delay}`}>
      <div className="skill-card">
        <div className="skill-card__header">
          <span className="skill-card__icon">{cat.ico}</span>
          <span className="skill-card__name">{cat.name}</span>
        </div>
        <div className="skill-card__pills">
          {cat.pills.map(p => <span key={p} className="skill-pill">{p}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <p className="section__label">02 — Technical Skills</p>
        <h2 className="section__title">Tools &amp; Technologies</h2>
        <div className="skills__grid">
          {SKILLS.map((cat, i) => (
            <SkillCard key={cat.name} cat={cat} delay={(i % 4) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
