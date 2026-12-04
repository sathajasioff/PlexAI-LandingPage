import { useEffect, useRef, useState } from 'react';
import CONTENT from './content.json';
import { useSmoothScroll, useReveal, SplitText, CountUp, prefersReducedMotion } from './anim.jsx';

const img = (lang, name) => `/images/${lang}/${name}.png`;
const GHL_FORM_ID = 'sMFqc4kJ7J3sgqO4H1MO';
const GHL_SCRIPT = 'https://links.leadgenprime.com/js/form_embed.js';

function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'fr') return q;
    const saved = window.localStorage.getItem('plexai-lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch (e) { /* storage unavailable */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Check = ({ c = '#37B9F7' }) => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3 3 7-7" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross = () => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 5l8 8M13 5l-8 8" fill="none" stroke="#69718A" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Logo = () => <img src="/logo-96.png" alt="" width="22" height="29" className="logo-img" />;

/* ------------------------------------------------------------------ Nav */
function Nav({ t, lang, setLang, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-pill">
        <a href="#top" className="brand"><Logo /><span>PlexAi</span></a>
        <nav className="nav-links hide-md" aria-label="Main">
          <a href="#comparer">{t.nav2}</a>
          <a href="#comment">{t.nav3}</a>
          <a href="#produit">{t.nav1}</a>
          <a href="#faq">{t.nav4}</a>
        </nav>
        <div className="nav-actions">
          <div className="lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <button type="button" className="theme-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'} title={theme === 'light' ? 'Dark mode' : 'Light mode'}>
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            )}
          </button>
          <a href="https://www.plexai.ca/login" className="nav-login hide-md">{t.login}</a>
          <a href="#contact" className="btn btn-brand btn-sm">{t.cta_nav}</a>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------- Hero: live search */
function useTypewriter(lines) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState('typing'); // typing → results → erasing
  useEffect(() => { setI(0); setText(''); setPhase('typing'); }, [lines]);
  useEffect(() => {
    const full = lines[i];
    if (prefersReducedMotion()) { setText(full); setPhase('results'); return; }
    let id;
    if (phase === 'typing') {
      if (text.length < full.length) id = setTimeout(() => setText(full.slice(0, text.length + 1)), 38);
      else id = setTimeout(() => setPhase('results'), 350);
    } else if (phase === 'results') {
      id = setTimeout(() => setPhase('erasing'), 4200);
    } else if (text.length > 0) {
      id = setTimeout(() => setText(text.slice(0, -2)), 14);
    } else {
      setI((i + 1) % lines.length); setPhase('typing');
    }
    return () => clearTimeout(id);
  }, [text, phase, i, lines]);
  return { text, phase, i };
}

function Hero({ t }) {
  const { text, phase, i } = useTypewriter(t.queries);
  const order = [i % 3, (i + 1) % 3, (i + 2) % 3];
  return (
    <section id="top" className="hero">
      <div className="hero-aurora" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-lines" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-top">
          <div className="badge reveal"><span className="pulse" />{t.badge}</div>
          <SplitText as="h1" className="h display" text={t.h1a} accent={t.h1b} breakAccent delay={100} />
          <div className="hero-sub">
            <p className="hero-lead reveal" style={{ transitionDelay: '300ms' }}>{t.sub}</p>
            <div className="hero-ctas reveal" style={{ transitionDelay: '420ms' }}>
              <a href="#contact" className="btn btn-brand btn-lg">{t.cta1} <Arrow /></a>
              <a href="#comment" className="btn btn-line btn-lg">{t.cta2}</a>
            </div>
          </div>
        </div>

        <div className="console reveal" style={{ transitionDelay: '550ms' }}>
          <div className="console-bar">
            <span className="console-tab is-on">{t.search_label}</span>
            <span className="console-tab">{t.lang === 'en' ? 'Address' : 'Adresse'}</span>
            <span className="console-tab">{t.lang === 'en' ? 'Link' : 'Lien'}</span>
          </div>
          <div className="console-input">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="#69718A" strokeWidth="1.6" /><path d="M12.5 12.5L16 16" stroke="#69718A" strokeWidth="1.6" strokeLinecap="round" /></svg>
            <span className="console-text" aria-live="off">{text}<i className="caret" /></span>
            <span className="console-go">{t.analyze}</span>
          </div>
          <div className={`console-results ${phase === 'results' ? 'is-on' : ''}`} aria-hidden={phase !== 'results'}>
            <div className="results-k">{phase === 'results' ? `${t.results_label} · 3` : (t.lang === 'en' ? 'Searching the market…' : 'Recherche dans le marché…')}</div>
            <div className="results-skel" aria-hidden="true">{[0, 1, 2].map((k) => <div className="skel" key={k}><i /><i /><i /></div>)}</div>
            <div className="results">
              {order.map((ri, k) => {
                const [addr, city, price, score, note] = t.results[ri];
                return (
                  <div className="result" key={ri} style={{ transitionDelay: `${k * 110}ms` }}>
                    <div className="result-top">
                      <div><div className="result-addr">{addr}</div><div className="result-city">{city}</div></div>
                      {score ? <span className="result-score">{score}</span> : <span className="result-match" aria-hidden="true" />}
                    </div>
                    <div className="result-foot"><b>{price}</b><span className={score ? 'mint' : ''}>{note}</span></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="sources reveal">
          <span className="sources-k">{t.sources_label}</span>
          {t.sources.map((s) => <span className="source" key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- Manual vs PlexAi: side by side */
function Compare({ t }) {
  return (
    <section id="comparer" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="kick reveal">{t.cmp_eyebrow}</div>
          <SplitText className="h h2" text={t.cmp_h_a} accent={t.cmp_h_b} />
        </div>
        <div className="vs">
          <div className="vs-card vs-manual reveal">
            <div className="vs-k">{t.man_sub}</div>
            <h3 className="h vs-title">{t.man_title}</h3>
            <div className="mess">
              {t.man_tabs.map((x, k) => <span className="mess-tab" key={x} style={{ '--r': `${(k % 2 ? 1 : -1) * (1 + k * 0.5)}deg` }}>{x}</span>)}
            </div>
            <ul className="list">{t.man_items.map((x) => <li key={x}><Cross />{x}</li>)}</ul>
            <div className="vs-foot">
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
              {t.man_foot}
            </div>
          </div>
          <div className="vs-link" aria-hidden="true"><span /><span /><span /><svg width="22" height="14" viewBox="0 0 22 14"><path d="M1 7h18M14 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></div>
          <div className="vs-card vs-ai reveal" style={{ transitionDelay: '150ms' }}>
            <div className="vs-ai-head">
              <div><div className="vs-k accent">{t.ai_sub}</div><h3 className="h vs-title">{t.ai_title}</h3></div>
              <div className="vs-ring"><span className="h">95</span></div>
            </div>
            <div className="vs-rows">
              {t.ai_rows.map(([k, v], n) => (
                <div className="vs-row" key={k} style={{ transitionDelay: `${300 + n * 90}ms` }}>
                  <span>{k}</span><b className={n < 4 ? 'mint' : ''}>{v}</b>
                </div>
              ))}
            </div>
            <div className="vs-foot accent">
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z" fill="currentColor" /></svg>
              {t.ai_foot}
            </div>
          </div>
        </div>
        <p className="flip-line reveal">{t.cmp_line_a} <span className="grad">{t.cmp_line_b}</span></p>
      </div>
    </section>
  );
}

/* ---------------------------------------------- How it works: 4 step cards */
function StepViz({ i, hv }) {
  if (i === 0) return (
    <div className="sv sv-search">
      <div className="sv-input"><svg width="14" height="14" viewBox="0 0 18 18" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><span>{hv.q}</span><i className="caret" /></div>
      <div className="sv-go">{hv.go} <Arrow /></div>
    </div>
  );
  if (i === 1) return (
    <div className="sv sv-score">
      <div className="sv-ring">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" className="rb" /><circle cx="32" cy="32" r="27" className="rf" /></svg>
        <b className="h">95</b>
      </div>
      <div className="sv-verdict">{hv.verdict}</div>
      <div className="sv-metrics">{hv.score.map(([k, v]) => <div key={k}><span>{k}</span><b className="mint">{v}</b></div>)}</div>
    </div>
  );
  if (i === 2) return (
    <div className="sv sv-deep">
      {hv.deep.map(([k, v], n) => <div className="sv-line" key={k}><span>{k}</span><b className={n < 2 ? 'mint' : ''}>{v}</b></div>)}
      <div className="sv-pdf"><svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>{hv.pdf}</div>
    </div>
  );
  return (
    <div className="sv sv-alert">
      <div className="sv-alert-head"><span className="sv-bell"><svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2a4 4 0 0 0-4 4v2.5L2.5 11h11L12 8.5V6a4 4 0 0 0-4-4zM6.5 13a1.5 1.5 0 0 0 3 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg></span><div><b>{hv.alert_t}</b><span>{hv.alert_m}</span></div><i className="sv-toggle" /></div>
      {hv.alerts.map(([a, c, p, tag], n) => (
        <div className="sv-alert-row" key={a} style={{ animationDelay: `${n * 0.25}s` }}>
          <div><b>{a}</b><span>{c}</span></div>
          <div className="r"><b>{p}</b><em className={n === 0 ? 'drop' : ''}>{tag}</em></div>
        </div>
      ))}
    </div>
  );
}

function Steps({ t }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % 4), 3800);
    return () => clearTimeout(id);
  }, [active, paused]);
  return (
    <section id="comment" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="kick reveal">{t.story_k}</div>
          <SplitText className="h h2" text={t.how_h} />
          <p className="sub reveal">{t.how_sub}</p>
        </div>
        <div className="steps reveal" onMouseLeave={() => setPaused(false)}>
          <div className="rail" aria-hidden="true"><i style={{ width: `${(active / 3) * 100}%` }} /></div>
          {t.steps.map((s, i) => (
            <article key={s[0]} className={`step ${i === active ? 'is-on' : ''} ${i < active ? 'is-done' : ''}`} onMouseEnter={() => { setActive(i); setPaused(true); }}>
              <div className="step-node" aria-hidden="true"><span>{i + 1}</span></div>
              <div className="step-tab">{s[0]}</div>
              <h3 className="h step-title">{s[1]}</h3>
              <p className="step-body">{s[2]}</p>
              <StepViz i={i} hv={t.hv} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- Bento grid */
function ZoningViz({ v, lang }) {
  return (
    <div className="viz viz-zoning">
      <div className="sat">
        <img src={`/images/${lang}/satellite.jpg`} alt="" loading="lazy" />
        <span className="sat-pin" />
        <span className="sat-k mono">{v.sat}</span>
      </div>
      <div className="zone-panel">
        <div className="zp-k mono">{v.zone_t}</div>
        <div className="zp-s">{v.zone_s}</div>
        <div className="zp-cities">{v.zone_l.map((c) => <span key={c}>{c}</span>)}</div>
        <div className="zp-k mono" style={{ marginTop: 16 }}>{v.allin}</div>
        {v.allin_rows.map(([k, val]) => <div className="zp-row" key={k}><span>{k}</span><b>{val}</b></div>)}
      </div>
    </div>
  );
}

function FinViz({ v }) {
  return (
    <div className="viz viz-fin">
      {v.fin_rows.map(([k, val], i) => (
        <div className="fin-row" key={k} style={{ transitionDelay: `${i * 90}ms` }}>
          <span>{k}</span><b className="mono">{val}</b>
        </div>
      ))}
      <div className="fin-bar"><i /></div>
      <div className="fin-out">
        <div><span>{v.fin_pay}</span><b>{v.fin_payv}</b></div>
        <div className="sm"><span>{v.fin_cash}</span><b>{v.fin_cashv}</b></div>
      </div>
    </div>
  );
}

function PriceViz({ v }) {
  // step chart: 249k → 225k → 199.9k
  const H = 120;
  const y = (p) => 12 + ((260000 - p) / 80000) * (H - 24);
  const pts = [[0, 249000], [56, 225000], [100, 199900]];
  const path = `M0,${y(249000)} H56 V${y(225000)} H98 V${y(199900)}`;
  return (
    <div className="viz viz-price">
      <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" className="ph-chart" aria-hidden="true">
        <g className="ph-draw">
        <defs><linearGradient id="phg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#37B9F7" stopOpacity="0.28" /><stop offset="1" stopColor="#37B9F7" stopOpacity="0" /></linearGradient></defs>
        <path d={`${path} V${H} H0 Z`} fill="url(#phg)" className="ph-area" />
        <path d={path} fill="none" stroke="#37B9F7" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="ph-points">
        {v.ph_points.map(([d, p, note], i) => (
          <div className="ph-pt" key={d} style={{ transitionDelay: `${400 + i * 150}ms` }}>
            <span className="mono">{d}</span><b>{p}</b><em className={i ? 'mint' : ''}>{note}</em>
          </div>
        ))}
        <div className="ph-pt total"><span className="mono">{v.ph_total}</span><b className="mint">{v.ph_totalv}</b></div>
      </div>
    </div>
  );
}

function Bento({ t, lang }) {
  const nums = ['336', t.lang === 'en' ? '1,081' : '1 081', '0–100', '24/7'];
  const [fin, price, zoning, live] = t.feats;
  const v = t.viz;
  const Head = ({ f, edge }) => (
    <div className="bento-copy">
      {f[4] ? <span className="tag">{edge}</span> : null}
      <h3 className="h">{f[0]}</h3>
      <p>{f[1]}</p>
    </div>
  );
  return (
    <section id="produit" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="kick reveal">{t.prod_eyebrow}</div>
          <SplitText className="h h2" text={t.bento_h_a} accent={t.bento_h_b} />
        </div>
        <div className="bento">
          <article className="bento-card reveal span2"><Head f={zoning} edge={t.edge} /><ZoningViz v={v} lang={lang} /></article>
          <article className="bento-card reveal">
            <Head f={live} edge={t.edge} />
            <div className="viz viz-live"><img src={img(lang, 'live')} alt={live[0]} loading="lazy" /></div>
          </article>
          <article className="bento-card reveal"><Head f={fin} edge={t.edge} /><FinViz v={v} /></article>
          <article className="bento-card reveal span2"><Head f={price} edge={t.edge} /><PriceViz v={v} /></article>
          <article className="bento-card reveal span2 b-flow">
            <h3 className="h">{t.dia_h_a} <span className="grad">{t.dia_h_b}</span></h3>
            <p className="flow-sub">{t.dia_sub}</p>
            <div className="flow">
              <div className="flow-step"><span>{t.dia1[0]}</span><b>{t.dia1[1]}</b></div>
              <i className="flow-line" />
              <div className="flow-step mid"><span>{t.dia2[0]}</span><b>{t.dia2[1]}</b></div>
              <i className="flow-line" />
              <div className="flow-step end"><span>{t.dia3[0]}</span><b>{t.dia3[1]}</b></div>
            </div>
          </article>
          <article className="bento-card reveal b-stats">
            <div className="stats-k mono"><span className="pulse" />{v.stats_t}</div>
            <div className="stats-grid">
              {nums.map((n, i) => <div key={i}><b className="h"><CountUp value={n} /></b><span>{t.stats_l[i]}</span></div>)}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- Testimonial carousel */
function Quotes({ t }) {
  const [i, setI] = useState(0);
  const n = t.reviews.length;
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setTimeout(() => setI((i + 1) % n), 6500);
    return () => clearTimeout(id);
  }, [i, paused, n]);
  const [q, w] = t.reviews[i];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="quotes reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="kick">{t.quote_k}</div>
          <svg className="qmark" width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><defs><linearGradient id="qg" x1="0" y1="0" x2="56" y2="44" gradientUnits="userSpaceOnUse"><stop stopColor="#2669EC" /><stop offset="1" stopColor="#37B9F7" /></linearGradient></defs><path d="M0 44V26C0 11 8 2 22 0l2 6C15 9 11 15 11 22h11v22H0zm32 0V26C32 11 40 2 54 0l2 6c-9 3-13 9-13 16h11v22H32z" fill="url(#qg)" /></svg>
          <blockquote key={`${t.lang}-${i}`} className="h quote">{q}</blockquote>
          <div className="quote-foot">
            <div className="quote-who"><b>{t.verified}</b><span>{w}</span></div>
            <div className="quote-nav">
              <button type="button" aria-label={t.prev} onClick={() => setI((i - 1 + n) % n)}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
              <div className="quote-dots">{t.reviews.map((_, k) => <span key={k} className={k === i ? 'is-on' : ''} />)}</div>
              <button type="button" aria-label={t.next} onClick={() => setI((i + 1) % n)}><Arrow /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- Lead form */
function LeadForm({ t }) {
  useEffect(() => {
    if (document.querySelector(`script[src="${GHL_SCRIPT}"]`)) return;
    const s = document.createElement('script');
    s.src = GHL_SCRIPT; s.async = true;
    document.body.appendChild(s);
  }, []);
  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <div className="lead reveal">
          <div className="lead-copy">
            <div className="kick">{t.lead_eyebrow}</div>
            <SplitText className="h h2" text={t.lead_h} />
            <p className="sub">{t.lead_sub}</p>
            <ul className="list bright">{t.lead_pts.map((p) => <li key={p}><Check />{p}</li>)}</ul>
          </div>
          <div className="lead-form" data-lenis-prevent>
            <div className="lead-form-k"><span className="pulse" />{t.lang === 'en' ? 'Takes 30 seconds' : 'Prend 30 secondes'}</div>
            <iframe
              src={`https://links.leadgenprime.com/widget/form/${GHL_FORM_ID}`}
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px', background: 'transparent' }}
              allowtransparency="true"
              id={`inline-${GHL_FORM_ID}`}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="PlexAI Lead Form"
              data-height="undefined"
              data-layout-iframe-id={`inline-${GHL_FORM_ID}`}
              data-form-id={GHL_FORM_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title="PlexAI Lead Form"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- FAQ */
function Faq({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="sec">
      <div className="wrap narrow">
        <div className="sec-head">
          <SplitText className="h h2" text={t.faq_h} />
          <p className="sub reveal">{t.faq_sub_a} <a href="#contact">{t.faq_sub_link}</a> {t.faq_sub_b}</p>
        </div>
        <div className="faq reveal">
          {t.faqs.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="faq-n">0{i + 1}</span><span className="faq-q">{q}</span><span className="plus" aria-hidden="true" />
              </button>
              <div className="faq-a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Final + footer */
function Final({ t }) {
  return (
    <section className="final-sec">
      <div className="wrap">
        <div className="final reveal">
          <div className="final-glow" aria-hidden="true" />
          <img src="/logo.png" alt="" className="final-logo" width="56" height="74" />
          <SplitText className="h h2 final-h" text={t.fin_h_a} accent={t.fin_h_b} breakAccent />
          <div className="final-ctas">
            <a href="#contact" className="btn btn-brand btn-lg">{t.cta1} <Arrow /></a>
            <a href="#contact" className="btn btn-line btn-lg">{t.fin_cta2}</a>
          </div>
        </div>
      </div>
      <div className="giant" aria-hidden="true">PlexAi</div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand"><div className="brand"><Logo /><span>PlexAi</span></div><p>{t.foot_desc}</p></div>
          <div className="foot-cols">
            {t.foot_cols.map(([h, links]) => (
              <div key={h}><span>{h}</span>{links.map(([u, l]) => <a key={l} href={u}>{l}</a>)}</div>
            ))}
          </div>
        </div>
        <div className="legal"><p><b>{t.legal_b}</b> {t.legal}</p><p>{t.rights}</p></div>
      </div>
    </footer>
  );
}

function initialTheme() {
  try {
    const saved = window.localStorage.getItem('plexai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { /* ignore */ }
  return 'light';
}

export default function App() {
  const [lang, setLangState] = useState(initialLang);
  const [theme, setThemeState] = useState(initialTheme);
  const setTheme = (th) => {
    setThemeState(th);
    try { window.localStorage.setItem('plexai-theme', th); } catch (e) { /* ignore */ }
  };
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const t = CONTENT[lang];
  const setLang = (l) => {
    setLangState(l);
    try { window.localStorage.setItem('plexai-lang', l); } catch (e) { /* ignore */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
  }, [lang]);
  useSmoothScroll();
  useReveal(lang);
  return (
    <div className="page">
      <Nav t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero t={t} />
        <Compare t={t} />
        <Steps t={t} />
        <Bento t={t} lang={lang} />
        <Quotes t={t} />
        <LeadForm t={t} />
        <Faq t={t} />
        <Final t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
