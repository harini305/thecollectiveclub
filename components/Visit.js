'use client';
import { useMemo, useState } from 'react';
import { business, faq } from '@/lib/content';
import { goTo } from '@/lib/bus';

const CATS = ['Starting', 'Classes', 'Membership', 'Visiting'];

export default function Visit() {
  const [cat, setCat] = useState('Starting');
  const [q, setQ] = useState('');
  const [copied, setCopied] = useState('Copy address');

  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    return faq.filter(([c, qq, a]) => (s ? (qq + ' ' + a).toLowerCase().includes(s) : c === cat));
  }, [q, cat]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(business.address); setCopied('Copied'); }
    catch { setCopied('Select it above'); }
    setTimeout(() => setCopied('Copy address'), 1600);
  };

  return (
    <section id="visit" className="sec fit fit-last visit on-light" aria-labelledby="visit-h">
      <div className="grid">
        <div className="vpanel on-dark">
          <h2 id="visit-h" className="disp h2">Find the club.</h2>
          <p className="addr">{business.addressLines[0]}<br />{business.addressLines[1]}</p>
          <div className="vrow">
            <button className="btn btn-blush" onClick={copy} aria-live="polite">{copied}</button>
            <a className="btn btn-line" href={business.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <a className="btn btn-line" href={`mailto:${business.email}`}>Email</a>
          </div>
          <div className="map">
            <iframe src={business.map} title="Map to The Collective Club, Peliatan, Ubud" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="vclose">
            <p>Any 3 classes in 7 days for IDR 650K.</p>
            <button className="btn btn-blush btn-sm" onClick={() => goTo('packages')}>Start with 3 classes</button>
          </div>
        </div>

        <div className="faq">
          <h2 className="disp h2">Every question.</h2>
          <div className="faq-tools">
            <label className="search">
              <span className="sr-only">Search questions</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" /><path d="M13 13l5 5" strokeLinecap="round" /></svg>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" autoComplete="off" />
            </label>
            <div className="tabs" role="tablist" aria-label="Question topics">
              {CATS.map((c) => (
                <button key={c} role="tab" aria-selected={!q && cat === c} onClick={() => { setQ(''); setCat(c); }}>{c}</button>
              ))}
            </div>
          </div>
          <div className="qa" role="tabpanel" aria-live="polite">
            {hits.length ? hits.map(([, qq, a], i) => (
              <details key={qq} name="faq" open={i === 0 && !q}>
                <summary>{qq}<i aria-hidden="true">+</i></summary>
                <p className="a">{a}</p>
              </details>
            )) : (
              <p className="none">No match. <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a> and a real person replies.</p>
            )}
          </div>
          <div className="faq-ph"><img src="/img/ugc-8.webp" alt="Members on the reformers in the studio" loading="lazy" /></div>
        </div>
      </div>
    </section>
  );
}
