
import { useState, useEffect } from 'react';
import { SunIco, MoonIco, MenuIco, CloseIco } from '../icons.js';

export default function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Achievements', '#achievements'], ['Certifications', '#certs'], ['Contact', '#contact'],
  ];

  return (
    <>
      <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <button className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            SK.
          </button>
          <ul className="nav__links">
            {links.map(([label, href]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
          <div className="nav__right">
            <button
              className="nav__theme"
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunIco /> : <MoonIco />}
            </button>
            <button
              className="nav__hamburger"
              onClick={() => setMob(o => !o)}
              aria-label="Toggle menu"
            >
              {mob ? <CloseIco /> : <MenuIco />}
            </button>
          </div>
        </div>
      </nav>

      {mob && (
        <div className="mob-nav">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMob(false)}>{label}</a>
          ))}
        </div>
      )}
    </>
  );
}
