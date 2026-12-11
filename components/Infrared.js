'use client';
import { useEffect, useRef, useState } from 'react';
import { infraredRows, chapters } from '@/lib/content';
import { emit } from '@/lib/bus';

export default function Infrared() {
  const cmp = useRef(null);
  const ir = useRef(null);
  const handle = useRef(null);
  const glow = useRef(null);
  const tagDay = useRef(null);
  const tagIr = useRef(null);
  const knob = useRef(null);
  const pos = useRef(50);
  const [side, setSide] = useState(0); // 0 infrared at TCC, 1 traditional hot
  const [swap, setSwap] = useState(false);

  // Direct DOM writes (no React render per pointer move): clip-path + transform + opacity only.
  const apply = (x) => {
    pos.current = Math.max(4, Math.min(96, x));
    const p = pos.current;
    ir.current.style.clipPath = `inset(0 0 0 ${p}%)`;
    handle.current.style.left = `${p}%`;
    const heat = (100 - p) / 100; // share of the frame showing infrared
    glow.current.style.opacity = (0.15 + heat * 0.85).toFixed(3);
    tagDay.current.style.opacity = p > 18 ? 1 : 0;
    tagIr.current.style.opacity = p < 72 ? 1 : 0;
    knob.current.setAttribute('aria-valuenow', Math.round(heat * 100));
  };

  useEffect(() => {
    apply(50);
    const el = cmp.current;
    let drag = false;
    const toX = (e) => { const r = el.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * 100; };
    const down = (e) => { drag = true; el.setPointerCapture(e.pointerId); apply(toX(e)); };
    const move = (e) => { if (drag) apply(toX(e)); };
    const up = () => { drag = false; };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, []);

  const onKey = (e) => {
    const step = e.shiftKey ? 20 : 5;
    if (e.key === 'ArrowLeft') { apply(pos.current - step); e.preventDefault(); }
    if (e.key === 'ArrowRight') { apply(pos.current + step); e.preventDefault(); }
    if (e.key === 'Home') { apply(4); e.preventDefault(); }
    if (e.key === 'End') { apply(96); e.preventDefault(); }
  };

  const pick = (s) => {
    if (s === side) return;
    setSwap(true);
    setTimeout(() => { setSide(s); setSwap(false); }, 180);
  };

  const ch = chapters[1];

  return (
    <section id="infrared" className="sec fit infrared on-dark" aria-labelledby="ir-h">
      <div className="grid">
        <div className="cmp-wrap">
          <div className="cmp-glow" ref={glow} aria-hidden="true" />
          <div className="cframe c-left" style={{ position: 'absolute', inset: 0 }}>
            <div className="cmp" ref={cmp}>
              <img src="/img/room-mat-regular.webp" alt="The mat room in natural daylight" loading="lazy" />
              <img ref={ir} className="ir" src="/img/room-mat-infrared.webp" alt="The same mat room with the infrared heat on" loading="lazy" />
              <span className="cmp-tag day" ref={tagDay}>Daylight</span>
              <span className="cmp-tag irt" ref={tagIr}>Infrared on, about 28–32°C</span>
              <div className="handle" ref={handle}>
                <button
                  ref={knob}
                  className="knob"
                  role="slider"
                  aria-label="Drag to compare daylight and infrared"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuetext="Share of the room with the infrared heat on"
                  onKeyDown={onKey}
                >
                  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M9 7l-6 6 6 6M17 7l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="ir-text">
          <h2 id="ir-h" className="disp h2">Infrared. Not hot Pilates.</h2>
          <p className="lede">Traditional hot Pilates heats the air. Our infrared panels use radiant heat for a gentler warmth through the whole studio, at about 28–32°C.<span className="more"> One mat room, two ways to move: daylight, or select sessions with the heat on.</span></p>
          <div className="seg" role="group" aria-label="Compare">
            <button aria-pressed={side === 0} onClick={() => pick(0)}>Infrared at TCC</button>
            <button aria-pressed={side === 1} onClick={() => pick(1)}>Traditional hot Pilates</button>
          </div>
          <dl className={`ir-rows${swap ? ' swap' : ''}`} aria-live="polite">
            {infraredRows.map((r) => (
              <div key={r[0]}><dt>{r[0]}</dt><dd><span>{r[1 + side]}</span></dd></div>
            ))}
          </dl>
          <p className="ir-note">Bring water and a towel (a must). Not suitable during pregnancy.</p>
          <div className="ir-actions">
            <button className="btn btn-blush" onClick={() => emit('video', { title: 'Inside the infrared room', video: ch.video, poster: ch.poster })}>Watch inside the infrared room</button>
          </div>
        </div>
      </div>
    </section>
  );
}
