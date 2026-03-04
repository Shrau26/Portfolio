
import { useReveal } from '../hooks.js';
import { ACHIEVEMENTS } from '../data.js';

function AchCard({ a, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal reveal--d${delay}`}>
      <div className="ach-card">
        <div className="ach-card__stripe" />
        <div className="ach-card__icon">{a.icon}</div>
        <div className="ach-card__body">
          <h3 className="ach-card__title">{a.title}</h3>
          <p className="ach-card__org">{a.org}</p>
          <p className="ach-card__sub">{a.sub}</p>
          <span className="chip chip--sm">{a.badge}</span>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <p className="section__label">04 — Achievements</p>
        <h2 className="section__title">Recognition &amp; Awards</h2>
        <div className="ach__grid">
          {ACHIEVEMENTS.map((a, i) => (
            <AchCard key={a.title} a={a} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
