
import { useReveal, useCounter } from '../hooks.js';

function StatBox({ value, label }) {
  const [count, ref] = useCounter(value);
  return (
    <div className="stat-box" ref={ref}>
      <div className="stat-box__val">{count}</div>
      <div className="stat-box__lbl">{label}</div>
    </div>
  );
}

export default function About() {
  const cardRef  = useReveal();
  const textRef  = useReveal();

  const stats = [
    { value: '5+', label: 'Projects Built' },
    { value: '6+', label: 'Technologies' },
    { value: '2',  label: 'Internships'   },
    { value: '2',  label: 'DIPEX Rounds'  },
  ];

  const tags = [
    'Full Stack Dev', 'AI/ML', 'Database Engineering',
    'Cybersecurity', 'Deep Learning', 'IoT', 'DIPEX Finalist',
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <p className="section__label">01 — About Me</p>
        <h2 className="section__title">
          Building Tomorrow&apos;s<br />Technology, Today
        </h2>

        <div className="about__grid">
          {/* card */}
          <div ref={cardRef} className="reveal">
            <div className="about__card">
              <div className="about__avatar">SK</div>
              <div className="about__name">Shravani Kadam</div>
              <div className="about__role">Information Technology · VIT Pune</div>
              <div className="about__stats">
                {stats.map(s => <StatBox key={s.label} {...s} />)}
              </div>
            </div>
          </div>

          {/* text */}
          <div ref={textRef} className="reveal reveal--d2">
            <p className="about__para">
              An IT student at <strong>VIT Pune</strong> with a strong foundation in{' '}
              <strong>Java, Python, and SQL</strong>, driven by a passion for building
              systems that are intelligent, secure, and scalable.
            </p>
            <p className="about__para">
              My experience spans <strong>AI-powered health systems</strong>,{' '}
              <strong>novel image encryption protocols</strong>, deep learning models,
              and full-stack web applications — bridging academic theory with real engineering.
            </p>
            <p className="about__para">
              A <strong>DIPEX 2025 State-Level Finalist</strong> currently seeking internships
              to scale impact. Passionate about the intersection of IoT and AI.
            </p>
            <div className="about__tags">
              {tags.map(t => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
