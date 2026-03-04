
import { useState } from 'react';
import { useReveal } from '../hooks.js';
import { GH, LI, MailIco, SendIco } from '../icons.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const leftRef  = useReveal();
  const rightRef = useReveal();

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all required fields.');
      return;
    }
    const mailto = `mailto:kadamshravani389@gmail.com?subject=${encodeURIComponent(
      form.subject || 'Portfolio Contact from ' + form.name
    )}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.name)} (${encodeURIComponent(form.email)})`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <p className="section__label">06 — Contact</p>
        <h2 className="section__title">Let&apos;s Work Together</h2>

        <div className="contact__grid">
          {/* left side */}
          <div ref={leftRef} className="reveal">
            <h3 className="contact__heading">Open to Opportunities</h3>
            <p className="contact__sub">
              Actively looking for internships, hackathon collaborations, and projects.
              Whether you have a role, an idea, or just want to connect — my inbox is open.
            </p>
            <div className="contact__links">
              <a href="mailto:kadamshravani389@gmail.com" className="contact-link">
                <span className="contact-link__icon">✉️</span>
                <span>
                  <small>EMAIL</small>
                  <strong>kadamshravani389@gmail.com</strong>
                </span>
              </a>
              <a href="https://linkedin.com/in/aspiringwebdeveloper" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link__icon"><LI /></span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>linkedin.com/in/aspiringwebdeveloper</strong>
                </span>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link__icon"><GH /></span>
                <span>
                  <small>GITHUB</small>
                  <strong>github.com/shravanikadam</strong>
                </span>
              </a>
            </div>
          </div>

          {/* form */}
          <div ref={rightRef} className="reveal reveal--d2">
            <div className="form-card">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">name *</label>
                  <input className="form-input" placeholder="Your name" value={form.name} onChange={set('name')} />
                </div>
                <div className="form-group">
                  <label className="form-label">email *</label>
                  <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">subject</label>
                <input className="form-input" placeholder="Internship / Collaboration / Project" value={form.subject} onChange={set('subject')} />
              </div>
              <div className="form-group">
                <label className="form-label">message *</label>
                <textarea className="form-input form-textarea" rows="5" placeholder="Tell me about the opportunity..." value={form.message} onChange={set('message')} />
              </div>
              <button className="btn btn--primary btn--full" onClick={handleSubmit}>
                <SendIco /> {sent ? 'Sent! ✓' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
