import { useEffect, useState } from 'react';
import CONTENT from './content.json';
import { useSmoothScroll, useReveal, useScrollTilt, SplitText, CountUp } from './anim.jsx';

const img = (lang, name) => `/images/${lang}/${name}.png`;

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
const Check = ({ c = '#5CC2F9' }) => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3 3 7-7" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross = () => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 5l8 8M13 5l-8 8" fill="none" stroke="#6B7389" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Logo = () => <img src="/logo-96.png" alt="" width="22" height="29" className="logo-img" />;

function Nav({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-row">
        <a href="#top" className="brand"><Logo /><span className="h">PlexAi</span></a>
        <nav className="nav-links hide-sm" aria-label="Main">
          <a href="#comparer">{t.nav2}</a>
          <a href="#produit">{t.nav1}</a>
          <a href="#comment">{t.nav3}</a>
          <a href="#faq">{t.nav4}</a>
        </nav>
        <div className="nav-actions">
          <div className="lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <a href="https://www.plexai.ca/login" className="nav-login hide-sm">{t.login}</a>
          <a href="#contact" className="btn btn-primary btn-sm">{t.cta_nav}</a>
        </div>
      </div>
    </header>
  );
}

function DealCard({ c }) {
  return (
    <div className="deal" aria-hidden="true">
      <div className="deal-toast t1"><span className="tdot mint" /><div><div className="tk">{c.toast1}</div><b>{c.toast1v}</b></div></div>
      <div className="deal-card">
        <div className="deal-top">
          <span className="live"><span className="tdot mint" />{c.live}</span>
          <span className="tag">{c.tag}</span>
        </div>
        <div className="deal-head">
          <div>
            <div className="h deal-addr">{c.addr}</div>
            <div className="deal-city">{c.city}</div>
          </div>
          <div className="ring">
            <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" className="ring-bg" /><circle cx="32" cy="32" r="27" className="ring-fg" /></svg>
            <span className="h">95</span>
          </div>
        </div>
        <div className="deal-verdict">{c.verdict}</div>
        <div className="deal-grid">
          <div><span>{c.ask}</span><b>{c.askv}</b></div>
          <div><span>{c.below}</span><b className="m">{c.belowv}</b></div>
          <div><span>{c.cap}</span><b className="m">{c.capv}</b></div>
          <div><span>{c.cf}</span><b className="m">{c.cfv}</b></div>
        </div>
        <div className="deal-bars">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => <i key={n} className={n > 6 ? "off" : ""} style={{ "--n": n }} />)}</div>
      </div>
      <div className="deal-toast t2"><span className="tdot violet" /><div><div className="tk">{c.toast2}</div><b>{c.toast2v}</b></div></div>
    </div>
  );
}

function Hero({ t }) {
  const ticker = [...t.ticker, ...t.ticker];
  return (
    <section id="top" className="hero">
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-row">
        <div className="hero-copy">
          <div className="pill reveal"><span className="dot" />{t.badge}</div>
          <SplitText as="h1" className="h h1" text={t.h1a} accent={t.h1b} delay={120} />
          <p className="lead reveal" style={{ transitionDelay: '350ms' }}>{t.sub}</p>
          <div className="btn-row reveal" style={{ transitionDelay: '450ms' }}>
            <a href="#contact" className="btn btn-primary btn-lg">{t.cta1} <Arrow /></a>
            <a href="#comment" className="btn btn-ghost btn-lg">{t.cta2}</a>
          </div>
          <p className="micro reveal" style={{ transitionDelay: '550ms' }}>{t.micro}</p>
        </div>
        <div className="hero-vis reveal" style={{ transitionDelay: '300ms' }}>
          <DealCard c={t.hero_card} />
        </div>
      </div>
      <div className="band reveal" style={{ transitionDelay: '650ms' }}>
        <div className="band-track">
          {ticker.map((k, i) => (
            <span className="band-item" key={i} aria-hidden={i >= t.ticker.length}>{k}<i>◆</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Compare({ t }) {
  return (
    <section id="comparer" className="section">
      <div className="wrap">
        <div className="eyebrow center reveal"><span className="line" />{t.cmp_eyebrow}</div>
        <SplitText className="h h2 center" text={t.cmp_h_a} accent={t.cmp_h_b} />
        <div className="cmp">
          <div className="cmp-card cmp-manual reveal">
            <div><div className="kicker">{t.man_sub}</div><h3 className="h h3 muted-h">{t.man_title}</h3></div>
            <div className="tabs-grid">
              {t.man_tabs.map((x) => <div className="fake-tab" key={x}><span className="box" />{x}</div>)}
            </div>
            <ul className="list">{t.man_items.map((x) => <li key={x}><Cross />{x}</li>)}</ul>
            <div className="cmp-foot">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
              {t.man_foot}
            </div>
          </div>
          <div className="cmp-arrow" aria-hidden="true">
            <span /><span /><span />
            <svg width="26" height="16" viewBox="0 0 26 16"><path d="M1 8h22M17 3l6 5-6 5" fill="none" stroke="#5CC2F9" strokeWidth="1.8" /></svg>
          </div>
          <div className="cmp-card cmp-ai reveal" style={{ transitionDelay: '150ms' }}>
            <div className="cmp-ai-head">
              <div><div className="kicker accent-k">{t.ai_sub}</div><h3 className="h h3">{t.ai_title}</h3></div>
              <div className="score-ring"><span className="h">95</span></div>
            </div>
            <div className="rows">
              {t.ai_rows.map(([k, v], i) => (
                <div className="row" key={k} style={{ transitionDelay: `${250 + i * 90}ms` }}>
                  <span>{k}</span><b style={{ color: i < 4 ? '#5FE3C8' : '#EEF2FA' }}>{v}</b>
                </div>
              ))}
            </div>
            <div className="cmp-foot accent-f">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z" fill="#5CC2F9" /></svg>
              {t.ai_foot}
            </div>
          </div>
        </div>
        <p className="tagline center reveal">{t.cmp_line_a} <span className="accent">{t.cmp_line_b}</span></p>
      </div>
    </section>
  );
}

const HOTSPOTS = [25, 46, 67, 88];

function Showcase({ t, lang }) {
  const ref = useScrollTilt();
  return (
    <section id="produit" className="showcase-sec">
      <div className="wrap">
        <div className="showcase-head">
          <div className="eyebrow"><span className="line" />{t.prod_eyebrow}</div>
          <SplitText className="h h2 left" text={t.prod_h_a} accent={t.prod_h_b} />
          <p className="sub left reveal">{t.prod_sub}</p>
        </div>
        <div className="showcase reveal" ref={ref}>
          <div className="showcase-glow" aria-hidden="true" />
          <div className="showcase-frame">
            <div className="showcase-img">
              <img src={img(lang, 'deep')} alt={t.shotlabel} loading="lazy" />
              {HOTSPOTS.map((x, i) => (
                <div className="callout" key={i} style={{ left: `${x}%`, '--d': `${300 + i * 160}ms` }}>
                  <div className="callout-box"><span>{t.callouts[i][0]}</span><b>{t.callouts[i][1]}</b></div>
                  <i className="callout-line" />
                  <i className="callout-dot" />
                </div>
              ))}
            </div>
          </div>
          <div className="callout-list">
            {t.callouts.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
        </div>
        <p className="caption center">{t.shotlabel}</p>
      </div>
    </section>
  );
}

function Stats({ t }) {
  const nums = ['336', t.lang === 'en' ? '1,081' : '1 081', '0–100', '24/7'];
  return (
    <section className="stats-sec">
      <div className="wrap">
        <div className="stats reveal">
          {nums.map((n, i) => (
            <div className="stat" key={i}><div className="stat-l">{t.stats_l[i]}</div><div className="h stat-n"><CountUp value={n} /></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How({ t, lang }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % t.steps.length), 7000);
    return () => clearTimeout(id);
  }, [step, paused, t.steps.length]);
  const cur = t.steps[step];
  return (
    <section id="comment" className="section">
      <div className="wrap">
        <div className="how-head">
          <SplitText className="h h2 left" text={t.how_h} />
          <p className="sub left reveal">{t.how_sub}</p>
        </div>
        <div className="how" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="how-steps reveal" role="tablist">
            {t.steps.map((s, i) => (
              <button key={s[0]} role="tab" aria-selected={i === step} className={`how-step ${i === step ? 'is-on' : ''}`} onClick={() => { setStep(i); setPaused(true); }}>
                <span className="how-num h">0{i + 1}</span>
                <span className="how-txt">
                  <span className="how-tab">{s[0]}</span>
                  <span className="how-title">{s[1]}</span>
                  {i === step ? <span className="how-body">{s[2]}</span> : null}
                </span>
                {i === step ? <span className={`how-bar ${paused ? 'is-paused' : ''}`} key={`${step}-${paused}`} /> : null}
              </button>
            ))}
          </div>
          <div className="how-vis reveal">
            <div key={`${lang}-${step}`} className="step-anim">
              <div className="shot framed"><img src={img(lang, cur[3])} alt={cur[1]} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Diagram({ t }) {
  return (
    <section className="section-tight">
      <div className="wrap">
        <div className="diagram reveal">
          <SplitText className="h h2" text={t.dia_h_a} accent={t.dia_h_b} />
          <p className="sub reveal">{t.dia_sub}</p>
          <div className="dia-row">
            <div className="dia-box reveal"><div className="dia-k">{t.dia1[0]}</div><div className="h dia-v">{t.dia1[1]}</div></div>
            <div className="dia-arrow" aria-hidden="true"><span /><span /><span /><svg width="26" height="16" viewBox="0 0 26 16"><path d="M1 8h22M17 3l6 5-6 5" fill="none" stroke="#5CC2F9" strokeWidth="1.8" /></svg></div>
            <div className="dia-box blue reveal" style={{ transitionDelay: '150ms' }}><div className="dia-k">{t.dia2[0]}</div><div className="h dia-v">{t.dia2[1]}</div></div>
            <div className="dia-arrow" aria-hidden="true"><span /><span /><span /><svg width="26" height="16" viewBox="0 0 26 16"><path d="M1 8h22M17 3l6 5-6 5" fill="none" stroke="#5CC2F9" strokeWidth="1.8" /></svg></div>
            <div className="dia-box mint reveal" style={{ transitionDelay: '300ms' }}><div className="dia-k">{t.dia3[0]}</div><div className="h dia-v">{t.dia3[1]}</div></div>
          </div>
          <p className="note">{t.dia_note}</p>
        </div>
      </div>
    </section>
  );
}

function Features({ t, lang }) {
  return (
    <section className="section-tight">
      <div className="wrap">
        <SplitText className="h h2 center" text={t.feat_h} />
        <div className="feats">
          {t.feats.map(([title, body, pts, image, badge], i) => (
            <article className={`feat reveal ${i % 2 ? 'rev' : ''}`} key={title}>
              <div className="feat-copy">
                {badge ? <span className="badge">{t.edge}</span> : null}
                <h3 className="h h3">{title}</h3>
                <p>{body}</p>
                <ul className="list bright">{pts.map((p) => <li key={p}><Check />{p}</li>)}</ul>
              </div>
              {image === 'live' ? (
                <div className="feat-vis live"><img src={img(lang, 'live')} alt={title} loading="lazy" /></div>
              ) : (
                <div className="feat-vis">
                  <div className="shot lift"><img src={img(lang, image)} alt={title} loading="lazy" /></div>
                  <div className="caption">{t.real}</div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews({ t }) {
  return (
    <section className="section-tight">
      <div className="wrap">
        <SplitText className="h h2 center" text={t.rev_h} />
        <p className="sub center reveal">{t.rev_sub}</p>
        <div className="reviews">
          {t.reviews.map(([q, w], i) => (
            <figure className="review reveal" key={i} style={{ transitionDelay: `${i * 90}ms` }}>
              <blockquote>« {q} »</blockquote>
              <figcaption><b>{t.verified}</b><span> · {w}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const GHL_FORM_ID = 'sMFqc4kJ7J3sgqO4H1MO';
const GHL_SCRIPT = 'https://links.leadgenprime.com/js/form_embed.js';

function LeadForm({ t }) {
  useEffect(() => {
    if (document.querySelector(`script[src="${GHL_SCRIPT}"]`)) return;
    const s = document.createElement('script');
    s.src = GHL_SCRIPT;
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return (
    <section id="contact" className="section-tight">
      <div className="wrap">
        <div className="lead-card reveal">
          <div className="lead-copy">
            <div className="eyebrow"><span className="line" />{t.lead_eyebrow}</div>
            <SplitText className="h h2 left" text={t.lead_h} />
            <p className="sub left">{t.lead_sub}</p>
            <ul className="list bright big">{t.lead_pts.map((p) => <li key={p}><Check c="#5FE3C8" />{p}</li>)}</ul>
          </div>
          <div className="lead-form-wrap ghl-form" data-lenis-prevent>
            <iframe
              src={`https://links.leadgenprime.com/widget/form/${GHL_FORM_ID}`}
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px', background: 'transparent' }}
              allowTransparency="true"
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

function Faq({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section-tight">
      <div className="wrap faq">
        <div className="faq-side">
          <SplitText className="h h2 left" text={t.faq_h} />
          <p className="sub left">{t.faq_sub_a} <a href="#contact">{t.faq_sub_link}</a> {t.faq_sub_b}</p>
        </div>
        <div className="faq-list reveal">
          {t.faqs.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}<span className="plus" aria-hidden="true" />
              </button>
              <div className="faq-a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final({ t }) {
  return (
    <section className="section-tight final-sec">
      <div className="wrap">
        <div className="final reveal">
          <SplitText className="h h2" text={t.fin_h_a} accent={t.fin_h_b} />
          <div className="btn-row">
            <a href="#contact" className="btn btn-primary btn-lg">{t.cta1} <Arrow /></a>
            <a href="#contact" className="btn btn-ghost btn-lg">{t.fin_cta2}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand"><div className="brand"><Logo /><span className="h">PlexAi</span></div><p>{t.foot_desc}</p></div>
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

export default function App() {
  const [lang, setLangState] = useState(initialLang);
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
      <Nav t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Compare t={t} />
        <Showcase t={t} lang={lang} />
        <Stats t={t} />
        <How t={t} lang={lang} />
        <Diagram t={t} />
        <Features t={t} lang={lang} />
        <Reviews t={t} />
        <LeadForm t={t} />
        <Faq t={t} />
        <Final t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
