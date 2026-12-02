import { Fragment, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Buttery smooth scrolling (same technique as fwdmediamarketing.com) + smooth anchor links. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = a.getAttribute('href');
      if (target.length < 2) return;
      const el = document.querySelector(target);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -72 });
    };
    document.addEventListener('click', onClick);
    window.__lenis = lenis;
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', onClick); lenis.destroy(); };
  }, []);
}

/** Adds `is-in` to every `.reveal` / `.split` element once it scrolls into view. */
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-in), .split:not(.is-in)');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/** Headline that rises in word by word. `accent` words are rendered in the accent colour. */
export function SplitText({ as: Tag = 'h2', text, accent, className = '', delay = 0, breakAccent = false }) {
  const words = [];
  text.split(' ').forEach((w) => words.push({ w, a: false }));
  if (accent) accent.split(' ').forEach((w) => words.push({ w, a: true }));
  return (
    <Tag className={`split ${className}`} aria-label={accent ? `${text} ${accent}` : text}>
      {words.map((x, i) => (
        <Fragment key={i}>
          {breakAccent && x.a && i > 0 && !words[i - 1].a ? <br className="hide-sm" /> : null}
          <span className="split-w" aria-hidden="true">
            <span className={x.a ? 'split-i accent' : 'split-i'} style={{ transitionDelay: `${delay + i * 55}ms` }}>{x.w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Number that counts up when it scrolls into view. Non-numeric parts (e.g. "0–100", "24/7") are shown as-is. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const m = /^([\d\s,.]+)$/.exec(value);
  const target = m ? parseInt(value.replace(/[^\d]/g, ''), 10) : null;
  const sep = value.includes(',') ? ',' : value.includes(' ') ? ' ' : '';
  const fmt = (n) => (sep ? n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n));
  const [shown, setShown] = useState(target == null ? value : fmt(0));
  useEffect(() => {
    if (target == null) return;
    if (prefersReducedMotion()) { setShown(fmt(target)); return; }
    const el = ref.current;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        setShown(fmt(Math.round(target * (1 - Math.pow(1 - p, 3)))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Scroll-linked tilt for the device mockup: starts tilted back, flattens as it reaches the centre of the screen. */
export function useScrollTilt() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)));
      el.style.setProperty('--tilt', `${(1 - p) * 18}deg`);
      el.style.setProperty('--lift', `${(1 - p) * 60}px`);
      el.style.setProperty('--scale', `${0.92 + p * 0.08}`);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);
  return ref;
}
