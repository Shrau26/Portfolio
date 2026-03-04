
import { useReveal } from '../hooks.js';
import { CERTS } from '../data.js';

function CertCard({ c, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal reveal--d${delay}`}>
      <div className="cert-card">
        <div className="cert-card__icon">{c.ico}</div>
        <div>
          <div className="cert-card__name">{c.name}</div>
          <div className="cert-card__issuer">{c.issuer}</div>
          <div className="cert-card__year">{c.year}</div>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certs" className="section certs-section">
      <div className="container">
        <p className="section__label">05 — Certifications</p>
        <h2 className="section__title">Professional Credentials</h2>
        <div className="certs__grid">
          {CERTS.map((c, i) => (
            <CertCard key={c.name} c={c} delay={(i % 4) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
