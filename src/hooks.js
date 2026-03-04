
import { useState, useEffect, useRef } from 'react';

// Scroll-reveal: adds .visible class when element enters viewport
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// Animated counter that counts up when element scrolls into view
export function useCounter(target) {
  const [value, setValue] = useState('0');
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      if (isNaN(parseInt(target))) { setValue(target); return; }
      const num = parseInt(target);
      const suffix = target.toString().replace(String(num), '');
      let cur = 0;
      const steps = 28;
      const inc = Math.max(1, Math.ceil(num / steps));
      const timer = setInterval(() => {
        cur = Math.min(cur + inc, num);
        setValue(cur + suffix);
        if (cur >= num) clearInterval(timer);
      }, 40);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return [value, ref];
}

// Cursor glow tracker
export function useCursor() {
  const [pos, setPos] = useState({ x: -999, y: -999 });
  useEffect(() => {
    const h = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return pos;
}
