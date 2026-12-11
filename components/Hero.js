'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroSlides } from '@/lib/content';
import { heatRise } from '@/lib/heatrise';
import { goTo } from '@/lib/bus';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef(null);
  const stage = useRef(null);

  useGSAP(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const panel = root.current.querySelectorAll('[data-hero-in]');

    // One orchestrated load moment: the panel text settles, the frame opens from the bottom.
    if (!reduce) {
      gsap.from(panel, { y: 18, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, delay: 0.1, clearProps: 'all' });
      gsap.fromTo(root.current.querySelector('.hero-frame .cframe'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' });
      // Ken Burns on the single wrapper (slides never get their own transform).
      gsap.fromTo(stage.current, { scale: 1 }, { scale: 1.035, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true, force3D: true });
    }

    let i = 0, changes = 0, busy = false, visible = true, pending = false, killed = false;
    let call;
    const schedule = () => { call = gsap.delayedCall(6.5, next); };
    async function next() {
      if (killed) return;
      if (!visible || document.hidden) { pending = true; return; }
      if (busy) return;
      busy = true;
      const n = (i + 1) % heroSlides.length;
      await heatRise(stage.current, heroSlides[n], { variant: changes, duration: 1.9, reduce });
      i = n; changes += 1; busy = false;
      if (!killed) schedule();
    }
    const resume = () => { if (pending && visible && !document.hidden) { pending = false; next(); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); }, { threshold: 0.2 });
    io.observe(root.current);
    document.addEventListener('visibilitychange', resume);
    // Warm the cache for the next slides.
    heroSlides.slice(1).forEach((s) => { const im = new Image(); im.src = s.src; });
    schedule();
    return () => { killed = true; call && call.kill(); io.disconnect(); document.removeEventListener('visibilitychange', resume); };
  }, { scope: root });

  const first = heroSlides[0];
  return (
    <section id="top" className="hero" ref={root} aria-label="The Collective Club">
      <div className="hero-panel">
        <div className="hero-main">
        <h1 className="disp" data-hero-in>Move with purpose.</h1>
        <p className="sub" data-hero-in>
          Dynamic Reformer, refined Barre and Mat Pilates, and our signature infrared heated mat classes in Ubud, Bali. Curated playlists, a boutique studio and a café for after.
        </p>
        <div className="hero-ctas" data-hero-in>
          <button className="btn btn-blush" onClick={() => goTo('packages')}>3 classes for IDR 650K</button>
          <a className="btn btn-line" href="#book">Book a class</a>
        </div>
        <ul className="hero-chips" data-hero-in aria-label="Jump to">
          {[
            ['#infrared', 'Infrared', '/img/tour-heat.webp'],
            ['#classes', 'Reformer', '/img/cls-reformer.webp'],
            ['#classes', 'Mat and Barre', '/img/cls-barre.webp'],
            ['#club', 'Café', '/img/bali-05-cafe-9x16.webp'],
          ].map(([h, l, img]) => (
            <li key={l}><a href={h}><img src={img} alt="" width="34" height="34" />{l}</a></li>
          ))}
        </ul>
        </div>
        <dl className="hero-facts" data-hero-in>
          <div><dt>Drop in</dt><dd>From IDR 250K</dd></div>
          <div><dt>Intro</dt><dd>3 classes in 7 days</dd></div>
          <div><dt>Studio</dt><dd>Peliatan, Ubud</dd></div>
        </dl>
      </div>
      <div className="hero-frame">
        <div className="cframe c-left" style={{ position: 'absolute', inset: 0 }}>
          <div className="hr-stage" ref={stage}>
            <img className="hr-img" src={first.src} alt={first.alt} style={{ objectPosition: first.pos }} fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
