'use client';
import { useEffect, useRef, useState } from 'react';
import { nav } from '@/lib/content';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const burgerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const hero = document.getElementById('top');
    const footer = document.querySelector('.ftr');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84;
        setSolid(hero ? hero.getBoundingClientRect().bottom <= hh + 1 : true);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Hide the header while the footer is on screen (the last section + footer fill the screen).
    const fio = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0 });
    footer && fio.observe(footer);

    // Scroll-spy for the active nav link.
    // Also watch the sections that have no nav link, so no link stays marked while they are on screen.
    const ids = ['top', ...nav.map((n) => n.href.slice(1)), 'book'];
    const sio = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const s = document.getElementById(id); s && sio.observe(s); });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); fio.disconnect(); sio.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; burgerRef.current?.focus(); };
  }, [open]);

  return (
    <>
      <header className={`hdr${solid ? ' solid' : ''}${hide ? ' hide' : ''}`}>
        <a href="#top" className="logo" aria-label="The Collective Club, back to top">
          <img className="lw" src="/img/tcc-white.png" alt="TCC Bali" width="1208" height="500" />
          <img className="lb" src="/img/tcc-black.png" alt="TCC Bali" width="1208" height="500" />
        </a>
        <nav aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href.slice(1) ? 'true' : undefined}>{n.label}</a>
          ))}
        </nav>
        <a href="#book" className="btn btn-cta cta">Book a class</a>
        <button ref={burgerRef} className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </header>
      <div className="sheet" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
        <button className="close" aria-label="Close menu" onClick={() => setOpen(false)}>×</button>
        {nav.map((n) => (
          <a key={n.href} className="big" href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a href="#book" className="btn btn-blush" onClick={() => setOpen(false)}>Book a class</a>
      </div>
    </>
  );
}
