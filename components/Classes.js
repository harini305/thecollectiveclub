'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { classes, quiz, quizResults, quizPick, steps } from '@/lib/content';
import { goBook, goTo } from '@/lib/bus';

function FlipCard({ c, flipped, picked, onToggle }) {
  return (
    <div
      className={`flip${flipped ? ' is-flipped' : ''}${picked ? ' picked' : ''}`}
      onClick={(e) => { if (!e.target.closest('button.btn')) onToggle(); }}
    >
      <div className="flip-inner">
        <div className="face front">
          <div className="ph"><img src={c.img} alt={c.alt} loading="lazy" style={{ objectPosition: c.pos }} /></div>
          <div className="cap">
            <b>{c.name}</b>
            <span>Drop in {c.price}</span>
          </div>
        </div>
        <div className="face back">
          <b>{c.name}</b>
          <p>{c.line}</p>
          {c.ladder ? (
            <ul className="ladder" aria-label="Reformer levels">
              {c.ladder.map(([n, l]) => <li key={n}>{n}<span>{l}</span></li>)}
            </ul>
          ) : null}
          <ul>{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="foot">
            <span className="price">Drop in <strong>{c.price}</strong></span>
            <button className="btn btn-blush btn-sm" onClick={() => goBook(c.filter)}>Book this class</button>
          </div>
        </div>
      </div>
      {/* Keyboard and touch: an explicit toggle so the back is reachable without hover */}
      <button className="sr-only" onClick={onToggle} aria-pressed={flipped}>
        {flipped ? `Show ${c.name} photo` : `Show ${c.name} details`}
      </button>
    </div>
  );
}

function Finder({ onPick }) {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState([]);
  const res = ans.length === 2 ? quizResults[quizPick[ans[1]][ans[0]]] : null;

  useEffect(() => { if (res) onPick(res[2]); }, [res, onPick]);

  const choose = (v) => {
    const a = [...ans.slice(0, step), v];
    setAns(a);
    if (step < quiz.length - 1) setStep(step + 1);
  };
  const reset = () => { setAns([]); setStep(0); onPick(null); };

  return (
    <>
      <div className="quiz-prog" aria-hidden="true">{quiz.map((_, j) => <i key={j} className={j <= (res ? 1 : step) ? 'on' : ''} />)}</div>
      {!res ? (
        <div aria-live="polite">
          <p className="disp quiz-q">{quiz[step].q}</p>
          <div className="quiz-opts">
            {quiz[step].o.map((o) => (
              <button key={o[1]} onClick={() => choose(o[1])}>{o[0]}<span>{o[2] || ''}</span></button>
            ))}
          </div>
        </div>
      ) : (
        <div className="quiz-result" aria-live="polite">
          <span className="rlabel">Your first class</span>
          <p className="disp rname">{res[0]}</p>
          <p>{res[1]}</p>
          <div className="row">
            <button className="btn btn-ink" onClick={() => goBook(classes.find((c) => c.id === res[2]).filter)}>Book this class</button>
            <button className="linkbtn" onClick={reset}>Start again</button>
          </div>
        </div>
      )}
      <div className="quiz-ph"><img src="/img/ugc-4.webp" alt="A member balancing on the reformer with a pink ball" loading="lazy" /></div>
    </>
  );
}

function FirstVisit({ active }) {
  const line = useRef(null);
  useEffect(() => {
    if (!active || !line.current) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = line.current;
    const len = p.getTotalLength();
    if (reduce) { p.style.strokeDasharray = 'none'; return; }
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' });
  }, [active]);
  return (
    <ol className="path" aria-label="Five steps to start">
      <svg viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true">
        <path ref={line} d="M2 0 V100" stroke="#A40000" strokeWidth="2.5" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
      {steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
      <li style={{ listStyle: 'none' }} className="no-dot">
        <button className="btn btn-ink btn-sm" onClick={() => goTo('packages')}>Start with step one</button>
      </li>
    </ol>
  );
}

export default function Classes() {
  const [flipped, setFlipped] = useState({});
  const [picked, setPicked] = useState(null);
  const [tab, setTab] = useState('finder');

  const onPick = useCallback((id) => {
    setPicked(id);
    if (id) setFlipped({ [id]: true });
  }, []);
  const toggle = (id) => setFlipped((f) => ({ ...f, [id]: !f[id] }));

  return (
    <section id="classes" className="sec fit classes on-light" aria-labelledby="classes-h">
      <div className="grid">
        <div className="classes-main">
          <div className="sec-head">
            <h2 id="classes-h" className="disp h2">Four ways to move.</h2>
            <p className="lede muted">From precision reformer work to heated mat. Every class is coached, set to a curated playlist and made to challenge, strengthen and refine.</p>
          </div>
          <div className="cards">
            {classes.map((c) => (
              <FlipCard key={c.id} c={c} flipped={!!flipped[c.id]} picked={picked === c.id} onToggle={() => toggle(c.id)} />
            ))}
          </div>
        </div>
        <aside className="panel" aria-label="Find your first class">
          <div className="tabs" role="tablist" aria-label="Getting started">
            <button role="tab" id="t-finder" aria-controls="p-finder" aria-selected={tab === 'finder'} onClick={() => setTab('finder')}>Find your class</button>
            <button role="tab" id="t-first" aria-controls="p-first" aria-selected={tab === 'first'} onClick={() => setTab('first')}>First visit</button>
          </div>
          <div className="tabpanel" role="tabpanel" id="p-finder" aria-labelledby="t-finder" hidden={tab !== 'finder'}>
            <Finder onPick={onPick} />
          </div>
          <div className="tabpanel" role="tabpanel" id="p-first" aria-labelledby="t-first" hidden={tab !== 'first'}>
            <FirstVisit active={tab === 'first'} />
          </div>
        </aside>
      </div>
    </section>
  );
}
