import { useState } from 'react';
import { SplitText } from './anim.jsx';

/**
 * Checkout links for each plan. Set them in Vercel → Project → Settings → Environment Variables:
 *   VITE_CHECKOUT_6M  = checkout / payment-link URL for the 6-month plan
 *   VITE_CHECKOUT_12M = checkout / payment-link URL for the 1-year plan
 * Until they are set, the buttons scroll to the sign-up form on this page.
 */
const CHECKOUT = {
  six: import.meta.env.VITE_CHECKOUT_6M || '',
  year: import.meta.env.VITE_CHECKOUT_12M || '',
};

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="ico"><path d="M4 9.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Pricing({ t, LeadForm }) {
  const p = t.pricing;
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="pr-hero">
        <div className="hero-lines" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-head">
            <div className="kick reveal">{p.kick}</div>
            <SplitText as="h1" className="h h2 pr-h" text={p.h_a} accent={p.h_b} />
            <p className="sub reveal">{p.sub}</p>
          </div>

          <div className="pr-grid">
            {p.plans.map((pl, i) => {
              const href = CHECKOUT[pl.id] || '#signup';
              const external = Boolean(CHECKOUT[pl.id]);
              return (
                <div className={`pr-card reveal ${pl.badge ? 'is-best' : ''}`} key={pl.id} style={{ transitionDelay: `${i * 120}ms` }}>
                  {pl.badge ? <span className="pr-badge">{pl.badge}</span> : null}
                  <div className="pr-name">{pl.name}</div>
                  <div className="pr-price"><b className="h">{pl.price}</b></div>
                  <div className="pr-per">{pl.per}</div>
                  <div className="pr-eq mono">{pl.eq}</div>
                  {pl.save ? <div className="pr-save">{pl.save}</div> : <div className="pr-save placeholder" aria-hidden="true">&nbsp;</div>}
                  <a href={href} className={`btn btn-lg ${pl.badge ? 'btn-brand' : 'btn-line'} pr-cta`} {...(external ? { rel: 'noopener' } : {})}>
                    {pl.cta} <Arrow />
                  </a>
                  {external ? <div className="pr-secure">
                    <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                    {p.secure}
                  </div> : null}
                  <div className="pr-inc">
                    <div className="pr-inc-t">{p.inc_t}</div>
                    <ul className="list bright">{p.inc.map((x) => <li key={x}><Check />{x}</li>)}</ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pr-demo reveal">
            <div><b>{p.demo_t}</b><span>{p.demo_b}</span></div>
            <a href="/#contact" className="btn btn-line btn-sm">{p.demo_cta} <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="sec pr-faq-sec">
        <div className="wrap narrow">
          <div className="sec-head"><SplitText className="h h2" text={p.faq_t} /></div>
          <div className="faq reveal">
            {p.faqs.map(([q, a], i) => (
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

      <div id="signup"><LeadForm t={{ ...t, lead_eyebrow: p.kick, lead_h: p.form_t, lead_sub: p.form_b }} /></div>
    </>
  );
}
