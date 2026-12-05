import { useEffect, useState } from 'react';
import MAP from './quebec-map.json';
import { SplitText, prefersReducedMotion } from './anim.jsx';

const img = (lang, name) => `/images/${lang}/${name}.png`;
const GHL_FORM_ID = 'sMFqc4kJ7J3sgqO4H1MO';
const GHL_SCRIPT = 'https://links.leadgenprime.com/js/form_embed.js';

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Tick = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* 24px line icons */
const I = {
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  house: 'M3 20h18M5 20V10l7-5 7 5v10M10 20v-5h4v5',
  calc: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8v3H8zM8.5 14h1M12 14h1M15.5 14h1M8.5 17.5h1M12 17.5h1M15.5 17.5h1',
  bell: 'M12 4a6 6 0 0 0-6 6v3.5L4.5 16h15L18 13.5V10a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  map: 'M9 4l-5 2v14l5-2 6 2 5-2V4l-5 2zM9 4v14M15 6v14',
  scale: 'M12 4v16M5 20h14M6 8h12M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z',
  key: 'M15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11.5 12.5L4 20M6 18l2 2M8 16l2 2',
  pct: 'M6 18L18 6M7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16.5 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  gauge: 'M4 16a8 8 0 1 1 16 0M12 16l4-5M4 16h2M18 16h2',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
};
const Ico = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Badge = ({ icon, children, className = '' }) => (
  <div className={`v-badge ${className}`}><Ico d={icon} size={15} />{children}</div>
);

/* ------------------------------------------------------------ Quebec map */
const CITY_ORDER = [0, 1, 5, 3, 2, 4, 6, 7];
function QuebecMap({ v }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % CITY_ORDER.length), 2600);
    return () => clearInterval(id);
  }, []);
  const { W, H, r } = MAP;
  const city = MAP.cities[CITY_ORDER[active]];
  return (
    <div className="qmap" aria-label={v.map_alt} role="img">
      <svg viewBox={`0 0 ${W} ${H}`} className="qmap-svg" aria-hidden="true">
        <g className="qmap-land">{MAP.land.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
        <g className="qmap-qc">{MAP.qc.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
        {MAP.cities.map(([n, x, y], i) => (
          <g key={n} className={`qmap-pin ${CITY_ORDER[active] === i ? 'is-on' : ''}`} style={{ '--d': `${(i % 4) * 0.5}s` }}>
            <circle className="halo" cx={x} cy={y} r="15" />
            <circle className="ring" cx={x} cy={y} r="7.5" />
            <circle className="dot" cx={x} cy={y} r="4.5" />
          </g>
        ))}
      </svg>
      <div className="qmap-tip" key={city[0]} style={{ left: `${(city[1] / W) * 100}%`, top: `${(city[2] / H) * 100}%` }}>
        <span className="qmap-flag" aria-hidden="true" />
        <b>{city[0]}</b><span>{v.map_tip}</span>
      </div>
      <div className="qmap-card">
        <span className="qmap-live"><i />{v.map_live}</span>
        <b>{v.map_card}</b>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Hero */
export function HeroV2({ t, lang }) {
  const v = t.v2;
  return (
    <section id="top" className="v-hero">
      <div className="wrap v-hero-grid">
        <div className="v-hero-copy">
          <Badge icon={I.spark} className="reveal">{t.badge}</Badge>
          <SplitText as="h1" className="v-h1" text={t.h1a} accent={t.h1b} delay={80} />
          <p className="v-lead reveal" style={{ transitionDelay: '200ms' }}>{t.sub}</p>
          <div className="v-ctas reveal" style={{ transitionDelay: '280ms' }}>
            <a href="#contact" className="v-btn v-btn-dark">{t.cta1} <Arrow /></a>
            <a href="#comment" className="v-btn v-btn-light">{t.cta2}</a>
          </div>
          <ul className="v-hero-pts reveal" style={{ transitionDelay: '360ms' }}>
            {v.hero_pts.map((p) => <li key={p}><Tick />{p}</li>)}
          </ul>
        </div>
        <div className="v-hero-map reveal" style={{ transitionDelay: '150ms' }}>
          <QuebecMap v={v} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Data sources → one score */
const SRC_ICONS = [I.list, I.doc, I.map, I.scale, I.key, I.pct];
export function SourcesV2({ t }) {
  const v = t.v2.int;
  const left = v.items.slice(0, 3);
  const right = v.items.slice(3);
  const Tile = ({ label, d }) => (
    <div className="int-tile"><span><Ico d={d} size={22} /></span><b>{label}</b></div>
  );
  return (
    <section className="v-sec">
      <div className="wrap">
        <div className="v-panel">
          <div className="v-head">
            <Badge icon={I.globe} className="reveal">{v.kick}</Badge>
            <SplitText className="v-h2" text={v.h} />
            <p className="v-sub reveal">{v.sub}</p>
          </div>
          <div className="int reveal">
            <svg className="int-lines" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
              {[60, 180, 300].map((y) => <path key={`l${y}`} d={`M230 ${y} H360 V180 H440`} />)}
              {[60, 180, 300].map((y) => <path key={`r${y}`} d={`M770 ${y} H640 V180 H560`} />)}
            </svg>
            <div className="int-col">{left.map((l, i) => <Tile key={l} label={l} d={SRC_ICONS[i]} />)}</div>
            <div className="int-core"><img src="/logo-96.png" alt="" /><b>{v.core}</b></div>
            <div className="int-col">{right.map((l, i) => <Tile key={l} label={l} d={SRC_ICONS[i + 3]} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Feature highlights */
const KF = [I.spark, I.house, I.calc, I.bell];
export function FeaturesV2({ t }) {
  const k = t.kf;
  return (
    <section id="features" className="v-sec">
      <div className="wrap">
        <div className="v-head">
          <Badge icon={I.shield} className="reveal">{k.kick}</Badge>
          <SplitText className="v-h2" text={`${k.h_a} ${k.h_b}`} />
          <p className="v-sub reveal">{k.sub}</p>
        </div>
        <div className="v-feats">
          {k.items.map(([title, body], i) => (
            <div className="v-feat reveal" key={title} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="v-ico"><Ico d={KF[i]} /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ How it works: insight cards + steps */
export function HowV2({ t, lang }) {
  const v = t.v2;
  const chips = t.feats.flatMap((f) => f[2]);
  const half = Math.ceil(chips.length / 2);
  const rows = [chips.slice(0, half), chips.slice(half)];
  const STEP_ICONS = [I.search, I.gauge, I.doc, I.bell];
  return (
    <section id="comment" className="v-sec">
      <div className="wrap">
        <div className="v-head">
          <Badge icon={I.gauge} className="reveal">{v.how_kick}</Badge>
          <SplitText className="v-h2" text={t.how_h} />
          <p className="v-sub reveal">{t.how_sub}</p>
        </div>
        <div className="v-ins">
          {[1, 2].map((si, i) => {
            const [, title, body, shot] = t.steps[si];
            return (
              <div className="v-ins-card reveal" key={title} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="v-ins-img"><img src={img(lang, shot)} alt="" loading="lazy" /></div>
                <div className="v-ins-txt">
                  <h3><Ico d={STEP_ICONS[si]} />{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="v-marquee reveal" aria-hidden="true">
          {rows.map((row, ri) => (
            <div className={`v-mq-row ${ri ? 'rev' : ''}`} key={ri}>
              <div className="v-mq-track">{[...row, ...row].map((c, i) => <span key={i}>{c}</span>)}</div>
            </div>
          ))}
        </div>
        <div className="v-panel v-steps-panel">
          <div className="v-steps">
            {t.steps.map(([k, title, body], i) => (
              <div className="v-step reveal" key={k} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="v-step-top"><span className="v-ico"><Ico d={STEP_ICONS[i]} /></span><em>{t.step} {i + 1}</em></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="v-steps-foot reveal">
            {v.how_foot.map((f, i) => <span key={f}><Ico d={[I.globe, I.shield, I.calc][i]} size={18} />{f}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Testimonials */
export function ReviewsV2({ t }) {
  const v = t.v2;
  return (
    <section className="v-sec">
      <div className="wrap">
        <div className="v-head">
          <Badge icon={I.shield} className="reveal">{v.rev_kick}</Badge>
          <SplitText className="v-h2" text={t.rev_h} />
          <p className="v-sub reveal">{t.rev_sub}</p>
        </div>
        <div className="v-revs">
          {t.reviews.map(([q, who], i) => (
            <figure className="v-rev reveal" key={who} style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
              <blockquote>{q}</blockquote>
              <figcaption>
                <span className="v-av">{who.trim()[0]}</span>
                <span><b>{who}</b><small>{t.verified}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ FAQ */
export function FaqV2({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="v-sec">
      <div className="wrap">
        <div className="v-panel">
          <div className="v-head">
            <Badge icon={I.search} className="reveal">{t.v2.faq_kick}</Badge>
            <SplitText className="v-h2" text={t.faq_h} />
            <p className="v-sub reveal">{t.faq_sub_a} <a href="#contact">{t.faq_sub_link}</a> {t.faq_sub_b}</p>
          </div>
          <div className="v-faq reveal">
            {t.faqs.map(([q, a], i) => (
              <div className={`v-faq-item ${open === i ? 'is-open' : ''}`} key={q}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{q}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <div className="v-faq-a"><div><p>{a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Closing CTA + lead form */
export function ContactV2({ t }) {
  useEffect(() => {
    if (document.querySelector(`script[src="${GHL_SCRIPT}"]`)) return;
    const s = document.createElement('script');
    s.src = GHL_SCRIPT; s.async = true;
    document.body.appendChild(s);
  }, []);
  return (
    <section id="contact" className="v-sec">
      <div className="wrap">
        <div className="v-panel v-cta">
          <div className="v-cta-copy">
            <Badge icon={I.spark} className="reveal">{t.lead_eyebrow}</Badge>
            <SplitText className="v-h2 v-left" text={t.fin_h_a} />
            <p className="v-sub v-left reveal">{t.lead_sub}</p>
            <ul className="v-hero-pts v-col reveal">{t.lead_pts.map((p) => <li key={p}><Tick />{p}</li>)}</ul>
          </div>
          <div className="v-form reveal" data-lenis-prevent>
            <div className="v-form-k"><span className="v-dot" />{t.lang === 'en' ? 'Takes 30 seconds' : 'Prend 30 secondes'}</div>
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

/* ------------------------------------------------------------ Smart search console */
function useTypewriter(lines) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState('typing');
  useEffect(() => { setI(0); setText(''); setPhase('typing'); }, [lines]);
  useEffect(() => {
    const full = lines[i];
    if (prefersReducedMotion()) { setText(full); setPhase('results'); return undefined; }
    let id;
    if (phase === 'typing') {
      if (text.length < full.length) id = setTimeout(() => setText(full.slice(0, text.length + 1)), 40);
      else id = setTimeout(() => setPhase('searching'), 300);
    } else if (phase === 'searching') {
      id = setTimeout(() => setPhase('results'), 1500);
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

export function SmartSearchV2({ t }) {
  const s = t.v2.search;
  const { text, phase, i } = useTypewriter(t.queries);
  const order = [i % 3, (i + 1) % 3, (i + 2) % 3];
  const showResults = phase === 'results';
  return (
    <section className="v-sec v-search-sec">
      <div className="wrap">
        <div className="vc reveal">
          <div className="vc-in">
            <div className="vc-tabs">{s.tabs.map((tb, k) => <span key={tb} className={k === 0 ? 'is-on' : ''}>{tb}</span>)}</div>
            <div className="vc-input">
              <Ico d={I.search} size={22} />
              <span className="vc-text" aria-live="off">{text}<i className="vc-caret" /></span>
              <span className="vc-go">{t.analyze}</span>
            </div>
            <div className="vc-k">
              {showResults ? <>{s.matches} · 3 <em>{s.sample}</em></> : phase === 'typing' ? ' ' : s.searching}
            </div>
            <div className={`vc-grid ${showResults ? 'is-res' : ''}`}>
              {order.map((ri, k) => {
                const [name, city, price, score, note] = t.v2.results[ri];
                return (
                  <div className="vc-card" key={k}>
                    <div className="vc-skel" aria-hidden="true"><i /><i /><i /></div>
                    <div className="vc-res" style={{ transitionDelay: `${k * 110}ms` }}>
                      <div className="vc-res-top"><div><b>{name}</b><span>{city}</span></div><em>{score}</em></div>
                      <div className="vc-res-foot"><b>{price}</b><span>{note}</span></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="vc-sources reveal">
          <span>{t.sources_label}</span>
          {t.sources.map((x) => <i key={x}>{x}</i>)}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Dashboard (sample data) */
const DASH_ICONS = [I.house, I.spark, I.pct, I.bell];
const CHART = [58, 61, 59, 64, 63, 68, 72, 70, 74, 79, 77, 84];
export function DashboardV2({ t }) {
  const d = t.v2.dash;
  const W = 1000; const H = 260; const pad = 10;
  const pts = CHART.map((v, k) => [pad + (k * (W - 2 * pad)) / (CHART.length - 1), H - ((v - 50) / 40) * H]);
  const path = pts.map(([x, y], k) => {
    if (!k) return `M${x},${y}`;
    const [px, py] = pts[k - 1]; const cx = (px + x) / 2;
    return `C${cx},${py} ${cx},${y} ${x},${y}`;
  }).join(' ');
  const tipIdx = [6, 11];
  const total = d.donut.reduce((a, [, n]) => a + Number(n), 0);
  let acc = 0;
  const DCOL = ['var(--accent)', '#7FA6F5', '#D3DFF8'];
  return (
    <section className="v-sec v-dash-sec">
      <div className="wrap">
        <div className="v-head">
          <Badge icon={I.gauge} className="reveal">{d.kick}</Badge>
          <SplitText className="v-h2" text={d.h} />
          <p className="v-sub reveal">{d.sub}</p>
        </div>
        <div className="vd-stats">
          {d.stats.map(([label, val, pct, note], k) => (
            <div className="vd-stat reveal" key={label} style={{ transitionDelay: `${k * 80}ms` }}>
              <div className="vd-stat-top"><span>{label}</span><i><Ico d={DASH_ICONS[k]} size={22} /></i></div>
              <b>{val}</b>
              <p className={k === 3 ? 'down' : 'up'}>
                <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d={k === 3 ? 'M1 2l5 5 3-3 7 6M16 6v4h-4' : 'M1 10l5-5 3 3 7-6M12 2h4v4'} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <em>{pct}</em> {note}
              </p>
            </div>
          ))}
        </div>
        <div className="vd-card vd-chart reveal">
          <div className="vd-card-h"><h3>{d.chart_h}</h3><span className="vd-sel">{d.chart_sel}<Ico d="M6 9l6 6 6-6" size={14} /></span></div>
          <div className="vd-plot">
            <div className="vd-y">{[90, 80, 70, 60, 50].map((v) => <span key={v}>{v}</span>)}</div>
            <div className="vd-area">
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((g) => <line key={g} x1="0" x2={W} y1={(g * H) / 4} y2={(g * H) / 4} />)}
                <path className="vd-fill" d={`${path} L${W - pad},${H} L${pad},${H} Z`} />
                <path className="vd-line" d={path} />
              </svg>
              {tipIdx.map((ti, k) => (
                <span className="vd-tip" key={ti} style={{ left: `${(pts[ti][0] / W) * 100}%`, top: `${(pts[ti][1] / H) * 100}%`, transitionDelay: `${900 + k * 250}ms` }}>{d.tips[k]}</span>
              ))}
            </div>
          </div>
          <div className="vd-x">{CHART.map((_, k) => <span key={k}>{(t.lang === 'en' ? 'W' : 'S') + (k + 1)}</span>)}</div>
        </div>
        <div className="vd-row">
          <div className="vd-card vd-table reveal">
            <div className="vd-card-h"><h3>{d.table_h}</h3><span className="vd-tag">{d.sample}</span></div>
            <div className="vd-tbl">
              <div className="vd-tr vd-th">{d.cols.map((c) => <span key={c}>{c}</span>)}</div>
              {d.rows.map(([n, city, price, score]) => (
                <div className="vd-tr" key={n}>
                  <span className="vd-prop"><i><Ico d={I.house} size={16} /></i>{n}</span><span>{city}</span><span>{price}</span><span><em className="vd-score">{score}</em></span>
                </div>
              ))}
            </div>
          </div>
          <div className="vd-card vd-donut reveal" style={{ transitionDelay: '120ms' }}>
            <div className="vd-card-h"><h3>{d.donut_h}</h3></div>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              {d.donut.map(([, n], k) => {
                const frac = Number(n) / total; const len = frac * 301.6;
                const el = <circle key={k} cx="60" cy="60" r="48" fill="none" stroke={DCOL[k]} strokeWidth="14" strokeDasharray={`${len - 3} ${301.6 - len + 3}`} strokeDashoffset={-acc} transform="rotate(-90 60 60)" />;
                acc += len; return el;
              })}
              <text x="60" y="58" textAnchor="middle" className="vd-dn">{total}</text>
              <text x="60" y="74" textAnchor="middle" className="vd-dl">{t.v2.search.matches}</text>
            </svg>
            <ul>{d.donut.map(([l, n], k) => <li key={l}><i style={{ background: DCOL[k] }} />{l}<b>{n}</b></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Key feature rows */
export function FeatureRowsV2({ t, lang }) {
  const f = t.v2.frows;
  const [tab, setTab] = useState(0);
  const [k, label, title, body, pts] = f.items[tab];
  return (
    <section id="tools" className="v-sec">
      <div className="wrap">
        <div className="v-head">
          <Badge icon={I.spark} className="reveal">{f.kick}</Badge>
          <SplitText className="v-h2" text={f.h} />
          <p className="v-sub reveal">{f.sub}</p>
        </div>
        <div className="vf-tabs reveal" role="tablist">
          {f.items.map((it, n) => (
            <button type="button" role="tab" aria-selected={tab === n} key={it[0]} className={tab === n ? 'is-on' : ''} onClick={() => setTab(n)}>{it[1]}</button>
          ))}
        </div>
        <div className="reveal">
          <div className="vf" key={k}>
            <div className="vf-img"><img src={img(lang, k)} alt={title} loading="lazy" /></div>
            <div className="vf-txt">
              <span className="v-ico"><Ico d={[I.doc, I.map, I.calc, I.pct, I.bell][tab]} /></span>
              <h3>{title}</h3>
              <p>{body}</p>
              <ul>{pts.map((p) => <li key={p}><Tick />{p}</li>)}</ul>
              <a href="#contact" className="v-btn v-btn-dark">{t.cta1} <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Final banner */
const BARS = [34, 72, 52, 60, 46, 100, 40, 72, 22, 60];
export function FinalV2({ t }) {
  const f = t.v2.final;
  return (
    <section className="v-sec v-final-sec">
      <div className="wrap">
        <div className="v-panel v-final">
          <div className="v-final-copy">
            <Badge icon={I.house} className="reveal">{f.badge}</Badge>
            <SplitText className="v-h2 v-left v-final-h" text={f.h} />
            <p className="v-sub v-left reveal">{f.sub}</p>
            <div className="v-ctas reveal">
              <a href="#contact" className="v-btn v-btn-blue">{t.cta1} <Arrow /></a>
              <a href={t.lang === 'en' ? '/pricing' : '/tarifs'} className="v-btn v-btn-dark">{f.cta2}</a>
            </div>
          </div>
          <div className="v-fcard reveal" style={{ transitionDelay: '150ms' }}>
            <div className="v-fcard-h"><b>{f.card_h}</b><span><Tick />{f.status}</span></div>
            <div className="v-fcard-in">
              <small>{f.inner_k}</small>
              <strong>{f.inner_v}</strong>
              <div className="v-bars">
                <i className="v-bars-line" />
                {BARS.map((h, k) => (
                  <div key={k} className={h === 100 ? 'is-top' : ''}><span style={{ height: `${h}%`, transitionDelay: `${300 + k * 60}ms` }} /><em>{f.months[k]}</em></div>
                ))}
              </div>
              <p className="v-fcard-s">{f.sample}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
