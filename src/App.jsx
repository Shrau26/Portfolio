
import { useState, useEffect } from 'react';
import Nav          from './components/Nav.jsx';
import Hero         from './components/Hero.jsx';
import About        from './components/About.jsx';
import Skills       from './components/Skills.jsx';
import Projects     from './components/Projects.jsx';
import Achievements from './components/Achievements.jsx';
import Certifications from './components/Certifications.jsx';
import Contact      from './components/Contact.jsx';

// Particle canvas initialisation
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  const resize = () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const pts = Array.from({ length: 60 }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  Math.random() * 1.3 + 0.3,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    a:  Math.random() * 0.45 + 0.12,
  }));

  const DIST = 115;
  let rafId;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';
    const col  = dark ? '99,179,255' : '59,130,246';

    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${p.a})`;
      ctx.fill();
    });

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < DIST) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(${col},${0.07 * (1 - d / DIST)})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(draw);
  };

  draw();
  return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', resize); };
}

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const cleanup = initParticles();
    return cleanup;
  }, []);

  return (
    <>
      <canvas id="particles" style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0, opacity:0.35 }} />
      <Nav theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>
          Built with <span>React</span> by <span>Shravani Kadam</span> ·
          Information Technology · VIT Pune · <span>2025</span>
        </p>
      </footer>
    </>
  );
}
