
import { useCursor } from '../hooks.js';
import { GH, LI, MailIco, ArrIco, DlIco } from '../icons.js';

export default function Hero() {
  const cursor = useCursor();

  return (
    <section className="hero">
      {/* cursor glow */}
      <div className="hero__cursor" style={{ left: cursor.x, top: cursor.y }} />

      {/* background layers */}
      <div className="hero__bg" />
      <div className="hero__grid" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="hero__content">
        {/* status badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for Internships &amp; Collaborations
        </div>

        {/* name */}
        <h1 className="hero__name">
          <span className="hero__name-first">Shravani</span>
          <span className="hero__name-last">Kadam</span>
        </h1>

        {/* title */}
        <p className="hero__title">
          <span>Full Stack Developer</span>
          <span className="hero__sep">·</span>
          <span>Database Engineer</span>
          <span className="hero__sep">·</span>
          <span>AI/ML Enthusiast</span>
        </p>

        {/* description */}
        <p className="hero__desc">
          Passionate about building intelligent systems, secure authentication protocols,
          and scalable web applications that solve real-world problems.
        </p>

        {/* CTAs */}
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            <ArrIco /> View Projects
          </a>
          <a
            href="#"
            className="btn btn--outline"
            onClick={e => { e.preventDefault(); alert('Update with your real resume PDF URL!'); }}
          >
            <DlIco /> Download Resume
          </a>
        </div>

        {/* socials */}
        <div className="hero__socials">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn" title="GitHub">
            <GH />
          </a>
          <a href="https://linkedin.com/in/aspiringwebdeveloper" target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">
            <LI />
          </a>
          <a href="mailto:kadamshravani389@gmail.com" className="social-btn" title="Email">
            <MailIco />
          </a>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="hero__scroll">
        <span>SCROLL</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
