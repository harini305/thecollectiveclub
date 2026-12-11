'use client';
import { useEffect, useRef, useState } from 'react';
import { chapters } from '@/lib/content';
import { heatRise } from '@/lib/heatrise';
import { emit } from '@/lib/bus';

export default function Club() {
  const stage = useRef(null);
  const queue = useRef({ busy: false, want: null, shown: null, n: 0 });
  const [current, setCurrent] = useState(null);
  const [posterOn, setPosterOn] = useState(false);
  const vid = useRef(null);

  // Play the muted loop only while the section is on screen.
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Hover-swap: show the chapter poster with a short heat-rise echo. Rapid hovers queue to the latest.
  const show = async (idx) => {
    const q = queue.current;
    q.want = idx;
    setCurrent(idx);
    setPosterOn(true);
    if (q.busy) return;
    while (q.want !== q.shown) {
      q.busy = true;
      const target = q.want;
      const c = chapters[target];
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      await heatRise(stage.current, { src: c.poster, alt: '', pos: c.cafe ? '50% 40%' : '50% 30%' }, { variant: q.n++, duration: 0.6, reduce, glow: 0.4, ease: 'power2.out' });
      q.shown = target;
      q.busy = false;
    }
  };
  const leave = () => { setPosterOn(false); setCurrent(null); };

  const play = (c) => emit('video', { title: c.k === 'Café' ? 'Inside the café' : c.k, video: c.video, poster: c.poster, cafe: !!c.cafe });

  return (
    <section id="club" className="sec fit club on-dark" aria-labelledby="club-h">
      <div className="grid">
        <div className="club-text">
          <h2 id="club-h" className="disp h2">See inside the club.</h2>
          <p className="lede">A short tour inside TCC Bali in Ubud: the space, the infrared room, the reformer studio and the people you&apos;ll train with. Pick a chapter to watch it.</p>
          <ul className="chapters" onMouseLeave={leave}>
            {chapters.map((c, i) => (
              <li key={c.k}>
                <button
                  className="chap"
                  aria-current={current === i ? 'true' : undefined}
                  onMouseEnter={() => show(i)}
                  onFocus={() => show(i)}
                  onBlur={leave}
                  onClick={() => play(c)}
                  aria-label={`Watch ${c.k}, ${c.d}`}
                >
                  <span className="th"><img src={c.poster} alt="" loading="lazy" /></span>
                  <span><b>{c.k}</b><span className="t">{c.t}</span></span>
                  <span className="d">{c.d}
                    <svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 8.5v9l7-4.5z" fill="currentColor" /></svg>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="cframe c-right club-frame">
          <video ref={vid} src="/video/space-loop.mp4" poster="/img/bali-01-the-space-4x5.webp" muted loop playsInline preload="none" aria-label="A walk through TCC Bali" />
          <div className="poster" style={{ opacity: posterOn ? 1 : 0 }} aria-hidden="true">
            <div className="hr-stage" ref={stage} />
          </div>
          <span className="play-note">{current === null ? 'The space, on loop' : `Watch ${chapters[current].k}, ${chapters[current].d}`}</span>
        </div>
      </div>
    </section>
  );
}
