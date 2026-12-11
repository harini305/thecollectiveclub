'use client';
import { useEffect, useRef, useState } from 'react';
import { appBullets } from '@/lib/content';
import { on } from '@/lib/bus';

const FILTERS = ['All', 'Reformer', 'Infrared', 'Barre', 'Mat'];
const SHOTS = [
  ['/img/app-intro.webp', 'The Momence app sign-in screen'],
  ['/img/app-class.webp', 'Booking a class in the Momence app'],
  ['/img/app-member.webp', 'A membership in the Momence app'],
];
// Fan positions for back, middle and front cards.
const SLOTS = [
  'translateX(-66%) rotate(-8deg) scale(.9)',
  'translateX(66%) rotate(8deg) scale(.9)',
  'translateX(0%) rotate(0deg) translateY(-3%)',
];

// Re-colour the widget's purple accents to the brand crimson (it renders in the page, not an iframe).
let brandQ = 0;
function brand(el) {
  if (brandQ) return;
  brandQ = requestAnimationFrame(() => {
    brandQ = 0;
    el.querySelectorAll('#momence-plugin-host-schedule a, #momence-plugin-host-schedule button, #momence-plugin-host-schedule span, #momence-plugin-host-schedule div').forEach((n) => {
      if (n.dataset.tcc) return;
      const cs = getComputedStyle(n);
      if (cs.backgroundColor === 'rgb(102, 58, 223)') { n.style.setProperty('background-color', '#A40000', 'important'); n.style.setProperty('border-color', '#A40000', 'important'); n.dataset.tcc = 1; }
      else if (cs.color === 'rgb(102, 58, 223)') { n.style.setProperty('color', '#A40000', 'important'); n.dataset.tcc = 1; }
      if (cs.borderColor === 'rgb(102, 58, 223)') n.style.setProperty('border-color', '#A40000', 'important');
    });
  });
}

export default function Book() {
  const host = useRef(null);
  const [filter, setFilter] = useState('All');
  const [state, setState] = useState('loading');
  const [order, setOrder] = useState([0, 1, 2]); // order[slot] = shot index; slot 2 is the front card

  useEffect(() => on('filter', (f) => setFilter(f)), []);

  // Mount the live Momence host-schedule plugin once per page (the module script only runs once).
  useEffect(() => {
    const el = host.current;
    const mount = () => {
      if (el.dataset.mounted) return;
      el.dataset.mounted = '1';
      el.innerHTML = '<div id="ribbon-schedule"></div>';
      const sc = document.createElement('script');
      sc.type = 'module'; sc.async = true;
      [['host_id', '91272'], ['teacher_ids', '[434625,453651,547848,434628,189735]'], ['location_ids', '[88228]'], ['tag_ids', '[]'], ['hide_tags', 'true'], ['hide_drop_in_price', 'true'], ['default_filter', 'show-all'], ['locale', 'en'], ['lock_timezone', 'Asia/Makassar']]
        .forEach(([k, v]) => sc.setAttribute(k, v));
      sc.src = 'https://momence.com/plugin/host-schedule/host-schedule.js';
      sc.onerror = () => setState('error');
      el.appendChild(sc);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mount(); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(el);
    let waited = 0;
    const iv = setInterval(() => {
      const r = el.querySelector('#momence-plugin-host-schedule');
      if (r && r.textContent.trim().length > 40) { setState('ready'); brand(el); }
      else if (el.dataset.mounted && (waited += 500) > 15000) setState((s) => (s === 'loading' ? 'slow' : s));
    }, 500);
    const mo = new MutationObserver(() => brand(el));
    mo.observe(el, { childList: true, subtree: true });
    return () => { io.disconnect(); clearInterval(iv); mo.disconnect(); };
  }, []);

  // Class filter: hide sessions whose text doesn't mention the chosen class type.
  useEffect(() => {
    const el = host.current;
    const run = () => {
      el.querySelectorAll('.momence-host_schedule-session_list-item').forEach((it) => {
        const txt = it.textContent.toLowerCase();
        const ok = filter === 'All' || (filter === 'Infrared' ? /infrared|heated/.test(txt) : txt.includes(filter.toLowerCase()));
        it.style.display = ok ? '' : 'none';
      });
    };
    run();
    let q = 0;
    const mo = new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; run(); }); });
    mo.observe(el, { childList: true, subtree: true });
    return () => { mo.disconnect(); cancelAnimationFrame(q); };
  }, [filter]);

  const toFront = (shot) => {
    setOrder((o) => {
      const slot = o.indexOf(shot);
      if (slot === 2) return o;
      const rest = o.filter((x) => x !== shot);
      return [rest[0], rest[1], shot];
    });
  };

  return (
    <section id="book" className="sec fit book on-dark" aria-labelledby="book-h">
      <div className="grid">
        <div className="book-left">
          <h2 id="book-h" className="disp h2">Book your spot.</h2>
          <p className="lede">Live classes, real spots left. Book up to 4 weeks ahead. Classes fill fast, so book about a week ahead.</p>
          <p className="pw">Bookings powered by Momence</p>
          <div className="app">
            <div className="app-text">
              <h3 className="disp">Your club in your pocket.</h3>
              <ul>{appBullets.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="fan" aria-label="Momence app screens, select one to bring it forward">
              {SHOTS.map(([src, alt], i) => {
                const slot = order.indexOf(i);
                return (
                  <button
                    key={src}
                    style={{ transform: SLOTS[slot], zIndex: slot + 1 }}
                    onMouseEnter={() => toFront(i)}
                    onFocus={() => toFront(i)}
                    onClick={() => toFront(i)}
                    aria-label={alt}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                );
              })}
            </div>
            <p className="find">Get Momence on the App Store or Google Play, search &quot;The Collective Club&quot; and pick the Ubud, Bali studio.</p>
          </div>
        </div>
        <div className="sched">
          <div className="sched-top">
            <div className="chips" role="group" aria-label="Filter classes">
              {FILTERS.map((f) => (
                <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <div className="sched-body" tabIndex={0} aria-label="Live class schedule">
            {state !== 'ready' && (
              <div className="sched-loading" role="status">
                {state === 'loading' && 'Loading the live schedule…'}
                {(state === 'slow' || state === 'error') && 'The live schedule is taking a while. You can also book every class in the Momence app.'}
              </div>
            )}
            <div ref={host} className="momence-host" />
          </div>
        </div>
      </div>
    </section>
  );
}
