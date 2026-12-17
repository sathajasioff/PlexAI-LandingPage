import { useEffect, useRef, useState } from 'react';
import CONTENT from './content.json';
import DealChecker from './DealChecker.jsx';
import ScoreExplainer from './ScoreExplainer.jsx';
import Pricing from './Pricing.jsx';
import LegalPage, { legalTitle } from './Legal.jsx';
import { HeroV2, SmartSearchV2, DashboardV2, FeatureRowsV2, SourcesV2, FeaturesV2, HowV2, ReviewsV2, FaqV2, ContactV2, FinalV2 } from './V2.jsx';
import { useSmoothScroll, useReveal, SplitText, CountUp, prefersReducedMotion } from './anim.jsx';

const img = (lang, name) => `/images/${lang}/${name}.png`;
const GHL_FORMS = {
  en: { id: 'sMFqc4kJ7J3sgqO4H1MO', name: 'PlexAI Lead Form' },
  fr: { id: 'gzmB3Yi1NhTjNchdMcnI', name: 'PlexAI Lead Form - French' },
};
const GHL_SCRIPT = 'https://links.leadgenprime.com/js/form_embed.js';

function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'fr') return q;
    const p = window.location.pathname;
    if (/^\/(politique-de-confidentialite|conditions-utilisation)\/?$/.test(p)) return 'fr';
    if (/^\/(privacy-policy|terms-of-use)\/?$/.test(p)) return 'en';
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
        <a href={IS_SUB ? '/' : '#top'} className="brand"><Logo /><span>PlexAi</span></a>
        <nav className="nav-links hide-md" aria-label="Main">
          <a href={hrefFix('#features')}>{t.nav_features}</a>
          <a href={hrefFix('#comment')}>{t.nav3}</a>
          <a href={hrefFix('#score')}>{t.score.nav}</a>
          <a href={hrefFix('#faq')}>{t.nav4}</a>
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
          <a href={hrefFix('#contact')} className="btn btn-brand btn-sm">{t.cta_nav}</a>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------- Hero */
function Hero({ t, lang }) {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-center">
        <div className="badge reveal"><span className="pulse" />{t.badge}</div>
        <SplitText as="h1" className="h display" text={t.h1a} accent={t.h1b} delay={80} />
        <p className="hero-lead reveal" style={{ transitionDelay: '250ms' }}>{t.sub}</p>
        <div className="hero-ctas reveal" style={{ transitionDelay: '350ms' }}>
          <a href="#contact" className="btn btn-brand btn-lg">{t.cta1} <Arrow /></a>
          <a href="#comment" className="btn btn-line btn-lg">{t.cta2}</a>
        </div>
        <p className="hero-micro reveal" style={{ transitionDelay: '420ms' }}>{t.micro}</p>
      </div>
      <div className="wrap">
        <div className="hero-shot reveal" style={{ transitionDelay: '500ms' }}>
          <div className="hero-shot-bar"><i /><i /><i /><span>app.plexai.ca</span></div>
          <img src={img(lang, 'laptop')} alt={t.shotlabel} />
        </div>
        <div className="sources reveal">
          <span className="sources-k">{t.sources_label}</span>
          {t.sources.map((x) => <span className="source" key={x}>{x}</span>)}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- Key features band */
const KF_ICONS = [
  <svg key="a" viewBox="0 0 32 32" aria-hidden="true"><path d="M13 5l2.2 6.3L21.5 13.5l-6.3 2.2L13 22l-2.2-6.3L4.5 13.5l6.3-2.2zM24 4l1 2.8 2.8 1-2.8 1L24 11.6l-1-2.8-2.8-1 2.8-1zM24 20l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z" /></svg>,
  <svg key="b" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 27h24M7 27V13l7-5 7 5v14M21 27V17h5v10M11.5 27v-5h5v5M11 15h1.5M15.5 15H17" /></svg>,
  <svg key="c" viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="4" width="18" height="24" rx="3" /><path d="M11 9h10v4H11zM11.5 18h1M16 18h1M20.5 18h1M11.5 23h1M16 23h1M20.5 23h1" /></svg>,
  <svg key="d" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5a7 7 0 0 0-7 7v5l-2.5 4h19L23 17v-5a7 7 0 0 0-7-7zM13 25a3 3 0 0 0 6 0M24.5 6.5a9 9 0 0 1 2.5 5M7.5 6.5a9 9 0 0 0-2.5 5" /></svg>,
];

function KeyFeatures({ t }) {
  const k = t.kf;
  return (
    <section id="features" className="kf-sec">
      <div className="wrap">
        <div className="kf reveal">
          <svg className="kf-mesh" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={i} d={`M${-100 + i * 18},${-40} C ${300 + i * 10},${200 - i * 6} ${700 - i * 8},${-60 + i * 9} ${1300 - i * 14},${150 + i * 4}`} />
            ))}
          </svg>
          <div className="kf-head">
            <div className="kf-kick">
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M5.3 8.2l1.8 1.8 3.6-3.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {k.kick}
            </div>
            <SplitText className="h kf-h" text={k.h_a} accent={k.h_b} />
            <p className="kf-sub">{k.sub}</p>
          </div>
          <div className="kf-grid">
            {k.items.map(([title, body], i) => (
              <div className="kf-item reveal" key={title} style={{ transitionDelay: `${150 + i * 90}ms` }}>
                <span className="kf-ico">{KF_ICONS[i]}</span>
                <h3 className="kf-t">{title}</h3>
                <p className="kf-b">{body}</p>
              </div>
            ))}
          </div>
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

/* ---------------------------------------------- How it works: 4 step cards with real screens */
const STEP_SHOTS = ['s-search', 's-score', 's-deep', 's-alerts'];

function Steps({ t, lang }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % 4), 4200);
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
        <div className="steps2" onMouseLeave={() => setPaused(false)}>
          {t.steps.map((s, i) => (
            <div className="reveal step2-wrap" key={s[0]} style={{ transitionDelay: `${i * 90}ms` }}>
            <article className={`step2 ${i === active ? 'is-on' : ''}`} onMouseEnter={() => { setActive(i); setPaused(true); }}>
              <div className="step2-head">
                <span className="step2-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="step2-tab">{s[0]}</span>
                <span className="step2-bar" aria-hidden="true"><i key={`${active}-${paused}`} className={i === active && !paused ? 'run' : i === active ? 'full' : ''} /></span>
              </div>
              <h3 className="h step2-title">{s[1]}</h3>
              <p className="step2-body">{s[2]}</p>
              <div className="step2-shot"><img src={img(lang, STEP_SHOTS[i])} alt={s[1]} loading="lazy" /></div>
            </article>
            </div>
          ))}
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
              key={(GHL_FORMS[t.lang] || GHL_FORMS.en).id}
              src={`https://links.leadgenprime.com/widget/form/${(GHL_FORMS[t.lang] || GHL_FORMS.en).id}`}
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px', background: 'transparent' }}
              allowtransparency="true"
              id={`inline-${(GHL_FORMS[t.lang] || GHL_FORMS.en).id}`}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name={(GHL_FORMS[t.lang] || GHL_FORMS.en).name}
              data-height="undefined"
              data-layout-iframe-id={`inline-${(GHL_FORMS[t.lang] || GHL_FORMS.en).id}`}
              data-form-id={(GHL_FORMS[t.lang] || GHL_FORMS.en).id}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title={(GHL_FORMS[t.lang] || GHL_FORMS.en).name}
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

/* ------------------------------------------------- Footer */
function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand"><div className="brand"><Logo /><span>PlexAi</span></div><p>{t.foot_desc}</p></div>
          <div className="foot-cols">
            {t.foot_cols.map(([h, links]) => (
              <div key={h}><span>{h}</span>{links.map(([u, l]) => <a key={l} href={hrefFix(u)}>{l}</a>)}</div>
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

const PATH = typeof window !== 'undefined' ? window.location.pathname : '/';
const IS_CALC = /^\/(calculator|calculateur)\/?$/.test(PATH);
const IS_PRICING = /^\/(pricing|tarifs)\/?$/.test(PATH);
const LEGAL = /^\/(privacy-policy|politique-de-confidentialite|privacy)\/?$/.test(PATH) ? 'privacy'
  : /^\/(terms-of-use|conditions-utilisation|terms)\/?$/.test(PATH) ? 'terms' : null;
const IS_SUB = IS_CALC || IS_PRICING || !!LEGAL;
/** On the calculator page, in-page anchors that only exist on the homepage point back to it. */
const hrefFix = (h) => {
  if (!IS_SUB || !h.startsWith('#') || h === '#top') return h;
  if (IS_CALC && (h === '#contact' || h === '#essai')) return h;
  return `/${h}`;
};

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
    document.title = LEGAL ? `${legalTitle(LEGAL, lang)} | PlexAi` : IS_CALC ? t.calc.page_title : IS_PRICING ? t.pricing.title : t.title;
  }, [lang]);
  useSmoothScroll();
  useReveal(lang);
  return (
    <div className="page">
      <Nav t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      {LEGAL ? (
        <main className="lp-page">
          <LegalPage kind={LEGAL} lang={lang} />
        </main>
      ) : IS_PRICING ? (
        <main className="pricing-page">
          <Pricing t={t} LeadForm={LeadForm} />
        </main>
      ) : IS_CALC ? (
        <main className="calc-page">
          <DealChecker t={t} lang={lang} />
          <LeadForm t={t} />
        </main>
      ) : (
      <main>
        <HeroV2 t={t} lang={lang} />
        <SmartSearchV2 t={t} />
        <DashboardV2 t={t} />
        <Compare t={t} />
        <SourcesV2 t={t} />
        <FeaturesV2 t={t} />
        <FeatureRowsV2 t={t} lang={lang} />
        <HowV2 t={t} lang={lang} />
        <ScoreExplainer t={t} />
        <ReviewsV2 t={t} />
        <FaqV2 t={t} />
        <ContactV2 t={t} />
        <FinalV2 t={t} />
      </main>
      )}
      <Footer t={t} />
    </div>
  );
}
