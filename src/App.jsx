import { useEffect, useState } from 'react';
import CONTENT from './content.json';
import { useSmoothScroll, useReveal, useScrollTilt, SplitText, CountUp } from './anim.jsx';

const LEAD_WEBHOOK = import.meta.env.VITE_LEAD_WEBHOOK_URL || '';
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
const Check = ({ c = '#7FA6FF' }) => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3 3 7-7" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross = () => (
  <svg className="ico" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 5l8 8M13 5l-8 8" fill="none" stroke="#6B7389" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="1" width="26" height="26" rx="8" fill="#12192B" stroke="#7FA6FF" strokeOpacity="0.5" /><path d="M8 19V11l6-4 6 4v8" fill="none" stroke="#7FA6FF" strokeWidth="2" strokeLinejoin="round" /><circle cx="14" cy="15" r="2" fill="#5FE3C8" /></svg>
);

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
          <a href="#contact" className="btn btn-light btn-sm">{t.cta_nav}</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }) {
  const ticker = [...t.ticker, ...t.ticker];
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap center">
        <div className="pill reveal"><span className="dot" />{t.badge}</div>
        <SplitText as="h1" className="h h1" text={t.h1a} accent={t.h1b} breakAccent delay={120} />
        <p className="lead reveal" style={{ transitionDelay: '350ms' }}>{t.sub}</p>
        <div className="btn-row reveal" style={{ transitionDelay: '450ms' }}>
          <a href="#contact" className="btn btn-light btn-lg">{t.cta1} <Arrow /></a>
          <a href="#comment" className="btn btn-ghost btn-lg">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5z" fill="currentColor" /></svg>{t.cta2}
          </a>
        </div>
        <p className="micro reveal" style={{ transitionDelay: '550ms' }}>{t.micro}</p>
      </div>
      <div className="ticker reveal" style={{ transitionDelay: '650ms' }}>
        <div className="ticker-track">
          {ticker.map((k, i) => (
            <div className="chip" key={i} aria-hidden={i >= t.ticker.length}>
              <span className="chip-dot" style={{ background: i % 2 ? '#5FE3C8' : '#7FA6FF' }} />{k}
            </div>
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
          <div className="cmp-arrow hide-sm" aria-hidden="true">
            <span /><span /><span />
            <svg width="26" height="16" viewBox="0 0 26 16"><path d="M1 8h22M17 3l6 5-6 5" fill="none" stroke="#7FA6FF" strokeWidth="1.8" /></svg>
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
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z" fill="#7FA6FF" /></svg>
              {t.ai_foot}
            </div>
          </div>
        </div>
        <p className="tagline center reveal">{t.cmp_line_a} <span className="accent">{t.cmp_line_b}</span></p>
      </div>
    </section>
  );
}

function Devices({ t, lang }) {
  const ref = useScrollTilt();
  return (
    <section id="produit" className="devices-sec">
      <div className="wrap">
        <div className="devices" ref={ref}>
          <div className="devices-glow" aria-hidden="true" />
          <div className="laptop">
            <div className="laptop-screen">
              <div className="cam" />
              <div className="screen"><img src={img(lang, 'laptop')} alt={t.shotlabel} loading="eager" /></div>
            </div>
            <div className="laptop-base"><div className="notch" /></div>
          </div>
          <div className="phone">
            <div className="phone-body">
              <div className="phone-screen">
                <div className="island" />
                <img src={img(lang, 'phone')} alt={t.ai_title} />
              </div>
            </div>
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
            <div className="stat" key={i}><div className="h stat-n"><CountUp value={n} /></div><div className="stat-l">{t.stats_l[i]}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How({ t, lang }) {
  const [step, setStep] = useState(0);
  const cur = t.steps[step];
  return (
    <section id="comment" className="section">
      <div className="wrap">
        <SplitText className="h h2 center" text={t.how_h} />
        <p className="sub center reveal">{t.how_sub}</p>
        <div className="step-tabs reveal" role="tablist">
          {t.steps.map((s, i) => (
            <button key={s[0]} role="tab" aria-selected={i === step} className={i === step ? 'is-on' : ''} onClick={() => setStep(i)}>
              {i + 1} · {s[0]}
            </button>
          ))}
        </div>
        <div className="step-panel reveal">
          <div key={step} className="step-anim">
            <div className="step-head">
              <div><div className="step-n">{t.step} {step + 1}</div><h3 className="h h3">{cur[1]}</h3></div>
              <p>{cur[2]}</p>
            </div>
            <div className="shot"><img src={img(lang, cur[3])} alt={cur[1]} /></div>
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
            <div className="dia-arrow" aria-hidden="true"><span /><span /><span /></div>
            <div className="dia-box blue reveal" style={{ transitionDelay: '150ms' }}><div className="dia-k">{t.dia2[0]}</div><div className="h dia-v">{t.dia2[1]}</div></div>
            <div className="dia-arrow" aria-hidden="true"><span /><span /><span /></div>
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

function LeadForm({ t, lang }) {
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState('sending');
    try {
      if (LEAD_WEBHOOK) {
        await fetch(LEAD_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, language: lang, source: 'plexai-landing', submittedAt: new Date().toISOString() }),
        });
      } else {
        console.warn('VITE_LEAD_WEBHOOK_URL is not set — lead was not sent anywhere.', data);
      }
      setState('sent');
    } catch (err) {
      setState('error');
    }
  };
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
          <div className="lead-form-wrap">
            {state === 'sent' ? (
              <div className="thanks" role="status">
                <svg width="48" height="48" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="none" stroke="#5FE3C8" strokeWidth="2" /><path className="draw" d="M13 22.5l6 6 12-13" fill="none" stroke="#5FE3C8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <h3 className="h h3">{t.thanks_h}</h3>
                <p>{t.thanks_p}</p>
              </div>
            ) : (
              <form className="form" onSubmit={submit}>
                <label>{t.f_name}<input name="name" required autoComplete="name" /></label>
                <label>{t.f_email}<input name="email" type="email" required autoComplete="email" /></label>
                <label>{t.f_phone}<input name="phone" type="tel" autoComplete="tel" /></label>
                <label>{t.f_type}
                  <select name="type" defaultValue="">
                    {t.f_types.map((o, i) => <option key={o} value={i === 0 ? '' : o} disabled={i === 0}>{o}</option>)}
                  </select>
                </label>
                <label className="full">{t.f_cities}<input name="cities" placeholder={t.f_cities_ph} /></label>
                <label className="full">{t.f_msg}<textarea name="message" rows="3" placeholder={t.f_msg_ph} /></label>
                <div className="full form-foot">
                  <button className="btn btn-light btn-lg" type="submit" disabled={state === 'sending'}>{t.f_submit} <Arrow /></button>
                  <span className="micro">{state === 'error' ? (lang === 'en' ? 'Something went wrong — please try again.' : 'Une erreur est survenue — veuillez réessayer.') : t.f_privacy}</span>
                </div>
              </form>
            )}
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
            <a href="#contact" className="btn btn-light btn-lg">{t.cta1} <Arrow /></a>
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
        <Devices t={t} lang={lang} />
        <Stats t={t} />
        <How t={t} lang={lang} />
        <Diagram t={t} />
        <Features t={t} lang={lang} />
        <Reviews t={t} />
        <LeadForm t={t} lang={lang} />
        <Faq t={t} />
        <Final t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
