import { useMemo, useState } from 'react';
import { SplitText } from './anim.jsx';

const DEFAULTS = { price: 450000, rent: 3600, taxes: 4800, down: 20, rate: 4.5 }; // sample values, not a real listing
const CLOSING = 2000; // notary, inspection, adjustments (estimate)

/** Quebec welcome tax (droits de mutation), 2026 general brackets. Montréal and some cities add higher brackets. */
export function welcomeTax(price) {
  const b = [[62900, 0.005], [315000, 0.01], [Infinity, 0.015]];
  let tax = 0, prev = 0;
  for (const [cap, rate] of b) { if (price > prev) tax += (Math.min(price, cap) - prev) * rate; prev = cap; }
  return tax;
}

/** Canadian fixed-rate mortgage: interest compounded semi-annually, paid monthly. */
function monthlyPayment(loan, ratePct, years = 25) {
  if (loan <= 0) return 0;
  const i = Math.pow(1 + ratePct / 100 / 2, 2 / 12) - 1;
  const n = years * 12;
  return i === 0 ? loan / n : (loan * i) / (1 - Math.pow(1 + i, -n));
}

export function analyse({ price, rent, taxes, down, rate }) {
  const gross = rent * 12;
  const vacancy = gross * 0.05;
  const upkeep = gross * 0.05;
  const mgmt = gross * 0.05;
  const insurance = 600;
  const noi = gross - vacancy - upkeep - mgmt - insurance - taxes;
  const loan = price * (1 - down / 100);
  const pay = monthlyPayment(loan, rate);
  const debt = pay * 12;
  const cfYear = noi - debt;
  const wtax = welcomeTax(price);
  const cash = price * (down / 100) + wtax + CLOSING;
  const cap = price > 0 ? (noi / price) * 100 : 0;
  const coc = cash > 0 ? (cfYear / cash) * 100 : 0;
  const dscr = debt > 0 ? noi / debt : 0;
  let pts = 0;
  pts += cap >= 6.5 ? 2 : cap >= 5 ? 1 : 0;
  pts += dscr >= 1.25 ? 2 : dscr >= 1.1 ? 1 : 0;
  pts += cfYear > 0 ? 1 : 0;
  const signal = cfYear < 0 ? 'neg' : pts >= 4 ? 'strong' : pts >= 2 ? 'fair' : 'weak';
  return { gross, noi, pay, cash, wtax, cfMonth: cfYear / 12, cap, coc, dscr, signal, pts,
    split: { mort: debt, tax: taxes, ops: vacancy + upkeep + mgmt + insurance, cf: Math.max(cfYear, 0) } };
}

function Slider({ label, value, min, max, step, onChange, fmt }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="dc-field">
      <span className="dc-label"><span>{label}</span><b className="mono">{fmt(value)}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ '--p': `${pct}%` }} />
    </label>
  );
}

export default function DealChecker({ t, lang }) {
  const c = t.calc;
  const [v, setV] = useState(DEFAULTS);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const r = useMemo(() => analyse(v), [v]);
  const loc = lang === 'en' ? 'en-CA' : 'fr-CA';
  const money = (n) => new Intl.NumberFormat(loc, { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n);
  const pct = (n, d = 2) => new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n) + (lang === 'en' ? '%' : ' %');
  const num = (n) => new Intl.NumberFormat(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const sig = { strong: c.strong, fair: c.fair, weak: c.weak, neg: c.neg }[r.signal];
  const total = r.split.mort + r.split.tax + r.split.ops + r.split.cf || 1;
  const parts = [['mort', c.s_mort], ['tax', c.s_tax], ['ops', c.s_ops], ['cf', c.s_cf]];
  const isDefault = JSON.stringify(v) === JSON.stringify(DEFAULTS);

  return (
    <section id="essai" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="kick reveal">{c.kick}</div>
          <SplitText className="h h2" text={c.h_a} accent={c.h_b} />
          <p className="sub reveal">{c.sub}</p>
        </div>

        <div className="dc reveal">
          <div className="dc-inputs">
            <div className="dc-top">
              <span className="dc-example mono">{isDefault ? c.example : c.yours}</span>
              {!isDefault ? <button type="button" className="dc-reset" onClick={() => setV(DEFAULTS)}>{c.reset}</button> : null}
            </div>
            <Slider label={c.price} value={v.price} min={100000} max={2000000} step={5000} onChange={set('price')} fmt={money} />
            <Slider label={c.rent} value={v.rent} min={500} max={15000} step={50} onChange={set('rent')} fmt={money} />
            <Slider label={c.taxes} value={v.taxes} min={500} max={25000} step={50} onChange={set('taxes')} fmt={money} />
            <Slider label={c.down} value={v.down} min={5} max={50} step={1} onChange={set('down')} fmt={(x) => `${x}${lang === 'en' ? '%' : ' %'}`} />
            <Slider label={c.rate} value={v.rate} min={2} max={9} step={0.05} onChange={set('rate')} fmt={(x) => pct(x)} />
            <p className="dc-assume">{c.assume}</p>
          </div>

          <div className="dc-out" aria-live="polite">
            <div className={`dc-hero ${r.cfMonth < 0 ? 'is-neg' : ''}`}>
              <div>
                <span className="dc-k">{c.cf}</span>
                <b className="h dc-big">{r.cfMonth >= 0 ? '+' : '−'}{money(Math.abs(r.cfMonth))}</b>
              </div>
              <div className={`dc-signal s-${r.signal}`}>
                <span className="dc-k">{c.signal}</span>
                <div className="dc-meter">{[0, 1, 2, 3, 4].map((k) => <i key={k} className={k < r.pts ? 'on' : ''} />)}</div>
                <b>{sig}</b>
              </div>
            </div>

            <div className="dc-grid">
              <div><span>{c.cap}</span><b>{pct(r.cap)}</b></div>
              <div><span>{c.coc}</span><b className={r.coc < 0 ? 'neg' : ''}>{pct(r.coc)}</b></div>
              <div><span>{c.dscr}</span><b className={r.dscr < 1 ? 'neg' : ''}>{num(r.dscr)}</b></div>
              <div><span>{c.pay}</span><b>{money(r.pay)}</b></div>
              <div><span>{c.noi}</span><b className={r.noi < 0 ? 'neg' : ''}>{money(r.noi)}</b></div>
              <div><span>{c.cash}</span><b>{money(r.cash)}</b></div>
            </div>

            <div className="dc-split">
              <span className="dc-k">{c.split}</span>
              <div className="dc-bar">{parts.map(([k]) => <i key={k} className={`b-${k}`} style={{ width: `${(r.split[k] / total) * 100}%` }} />)}</div>
              <div className="dc-legend">{parts.map(([k, l]) => <span key={k}><i className={`b-${k}`} />{l}</span>)}</div>
            </div>

            <a href="#contact" className="btn btn-brand btn-lg dc-cta">{c.cta}
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <p className="dc-note">{c.cta_note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
