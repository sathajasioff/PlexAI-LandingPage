import { useEffect, useState } from 'react';
import { SplitText, prefersReducedMotion } from './anim.jsx';

const ICONS = [
  <path key="0" d="M3 17l5-5 4 4 8-9M15 7h5v5" />,
  <path key="1" d="M4 20V10M10 20V4M16 20v-7M2 20h20" />,
  <path key="2" d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3.1 4.5 1.4 4.5 3.2-2 3.2-4.5 3.2-4.5-1.4-4.5-3.2" />,
  <path key="3" d="M4 4h16v16H4zM4 10h16M10 4v16" />,
  <path key="4" d="M4 6h16M4 12h10M4 18h6M18 14v6M15 17h6" />,
  <path key="5" d="M3 11l9-7 9 7v9H3zM9 20v-5h6v5" />,
];

export default function ScoreExplainer({ t }) {
  const s = t.score;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % s.factors.length), 3200);
    return () => clearTimeout(id);
  }, [active, paused, s.factors.length]);
  const f = s.factors[active];

  return (
    <section id="score" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="kick reveal">{s.kick}</div>
          <SplitText className="h h2" text={s.h_a} accent={s.h_b} />
          <p className="sub reveal">{s.sub}</p>
        </div>

        <div className="se reveal">
          {/* left: the score */}
          <div className="se-score">
            <div className="se-k mono">{s.sample}</div>
            <div className="se-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" className="se-rb" />
                <circle cx="60" cy="60" r="52" className="se-rf" />
              </svg>
              <div className="se-num"><b className="h">82</b><span>/100</span></div>
            </div>
            <div className="se-verdict">{s.verdict}</div>
            <div className="se-k mono" style={{ marginTop: 6 }}>{s.sample_score}</div>
            <div className="se-conf"><span className="se-k mono">{s.conf}</span><b>{s.conf_v}</b><div className="se-conf-bar"><i /><i /><i className="off" /></div></div>
            <div className="se-focus" key={active}>
              <span className="se-focus-k mono">{f[0]}</span>
              <b className="h">{f[3]}</b>
              <span className="se-src"><i />{f[2]}</span>
            </div>
          </div>

          {/* right: the six signals */}
          <div className="se-list" onMouseLeave={() => setPaused(false)}>
            {s.factors.map(([name, what, src, val], i) => (
              <button type="button" key={name} className={`se-row ${i === active ? 'is-on' : ''}`}
                onMouseEnter={() => { setActive(i); setPaused(true); }} onFocus={() => { setActive(i); setPaused(true); }} onClick={() => { setActive(i); setPaused(true); }}>
                <span className="se-ico"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg></span>
                <span className="se-txt">
                  <span className="se-name">{name}<em className="mono">{val}</em></span>
                  <span className="se-what">{what}</span>
                  <span className="se-src"><i />{src}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="se-trust reveal">
          {s.trust.map((x) => (
            <span key={x}><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>{x}</span>
          ))}
        </div>
        <p className="se-note reveal">{s.note}</p>
      </div>
    </section>
  );
}
