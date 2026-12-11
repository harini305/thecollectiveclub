'use client';
import { useEffect, useState } from 'react';
import { business } from '@/lib/content';

// Icon-only WhatsApp button. Hidden over the hero and at the footer.
export default function WhatsApp() {
  const [off, setOff] = useState(true);
  useEffect(() => {
    const hero = document.getElementById('top');
    const footer = document.querySelector('.ftr');
    const state = { hero: true, footer: false };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.target === hero) state.hero = e.intersectionRatio > 0.35; else state.footer = e.isIntersecting; });
      setOff(state.hero || state.footer);
    }, { threshold: [0, 0.35, 1] });
    hero && io.observe(hero);
    footer && io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <a className={`wa${off ? ' off' : ''}`} href={business.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" tabIndex={off ? -1 : 0}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 0 0 12 23.8 11.8 11.8 0 0 0 20.4 3.6z" /></svg>
    </a>
  );
}
