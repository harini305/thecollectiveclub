'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// One reveal per section, played once as the section arrives:
// 1. the heading rises line by line out of a mask,
// 2. photos wipe upwards (heat rises, like the hero) while the picture settles from a slight zoom,
// 3. text, rows and buttons follow in a short stagger.
// Only transform, opacity and clip-path are animated, and every inline style is cleared at the end,
// so the hover, flip and drag effects underneath work as before. A failsafe finishes any section
// that is on screen but has not played (for example after a fast nav jump).
const SECTIONS = {
  club: { img: ['.club-frame'], text: ['.club-text .lede', '.chapters > li'] },
  classes: { img: ['.cards .face.front .ph', '.quiz-ph'], text: ['.sec-head .lede', '.cards > *', '.classes-main > .tabs', '.tabpanel:not([hidden]) .quiz > *'] },
  infrared: { img: ['.cmp-wrap > .cframe'], text: ['.ir-text .lede', '.ir-text .seg', '.ir-rows > div', '.ir-note', '.ir-actions'] },
  packages: { img: ['.intro-card .ph', '.unl .ph'], text: ['.pk-left .muted', '.intro-card .txt > *', '.unl .txt > *', '.credits > .tabs', '.credits .tabpanel:not([hidden]) > *', '.cr-foot'] },
  book: { img: [], rise: ['.fan'], text: ['.book-left .lede', '.book-left .pw', '.app-text > *', '.find', '.sched'] },
  visit: { img: ['.map', '.faq-ph'], text: ['.vpanel .addr', '.vrow > *', '.vclose', '.faq-tools > *', '.qa > *'] },
};

const pick = (root, sels) => sels.flatMap((s) => [...root.querySelectorAll(s)]);

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tls = [];

      Object.entries(SECTIONS).forEach(([id, cfg]) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        // A section already on screen at load (refresh mid-page) stays as it is.
        if (sec.getBoundingClientRect().top < innerHeight * 0.8) return;

        const h2s = [...sec.querySelectorAll('h2.h2')];
        const splits = h2s.map((h) => SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'rv-line' }));
        const lines = splits.flatMap((s) => s.lines);
        const imgs = pick(sec, cfg.img);
        const inner = imgs.map((f) => f.firstElementChild).filter(Boolean);
        const rise = pick(sec, cfg.rise || []);
        const text = pick(sec, cfg.text);

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: 'power3.out' },
          onComplete: () => {
            splits.forEach((s) => s.revert());
            gsap.set([...imgs, ...inner, ...rise, ...text], { clearProps: 'transform,opacity,clipPath' });
          },
        });

        gsap.set(lines, { yPercent: 105 });
        gsap.set(imgs, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(inner, { scale: 1.14 });
        gsap.set([...rise, ...text], { opacity: 0, y: 26 });

        tl.to(lines, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.09 }, 0)
          .to(imgs, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', stagger: 0.08 }, 0.05)
          .to(inner, { scale: 1, duration: 1.5, ease: 'power2.out', stagger: 0.08 }, 0.05)
          .to(rise, { opacity: 1, y: 0, duration: 0.9 }, 0.2)
          .to(text, { opacity: 1, y: 0, duration: 0.7, stagger: { each: 0.045, amount: Math.min(0.6, text.length * 0.045) } }, 0.25);

        ScrollTrigger.create({ trigger: sec, start: 'top 72%', once: true, onEnter: () => tl.play() });
        tls.push({ sec, tl });
      });

      // Failsafe: a section on screen never stays hidden.
      const iv = setInterval(() => {
        tls.forEach(({ sec, tl }) => {
          if (tl.progress() > 0 || tl.isActive()) return;
          const r = sec.getBoundingClientRect();
          if (r.top < innerHeight && r.bottom > 0) tl.play();
        });
      }, 1200);

      return () => {
        clearInterval(iv);
        tls.forEach(({ tl }) => tl.progress(1).kill());
      };
    });

    return () => mm.revert();
  }, []);
  return null;
}
