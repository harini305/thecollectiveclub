'use client';
import { useEffect, useRef, useState } from 'react';
import { credits, unlimited, terms, checkout, business } from '@/lib/content';
import { emit } from '@/lib/bus';

function PriceRoll({ value }) {
  // Old value slides up and out, new one rises in (CSS transitions, so rapid toggles retarget).
  const [items, setItems] = useState([{ v: value, k: 0, cls: '' }]);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const k = Date.now();
    setItems((it) => [...it.slice(-1).map((x) => ({ ...x, cls: 'out-up' })), { v: value, k, cls: 'in-down' }]);
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setItems((it) => it.map((x) => (x.k === k ? { ...x, cls: '' } : x)))); });
    const t = setTimeout(() => setItems((it) => it.filter((x) => x.k === k)), 360);
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); clearTimeout(t); };
  }, [value]);
  return <span className="roll">{items.map((x) => <span key={x.k} className={x.cls} aria-hidden={x.cls === 'out-up' ? 'true' : undefined}>{x.v}</span>)}</span>;
}

export default function Packages() {
  const [plan, setPlan] = useState('1m');
  const [tab, setTab] = useState(0);
  const u = unlimited[plan];
  const tabs = [...credits.map((c) => c.tab), 'Validity and T&Cs'];

  const buy = (title, url) => emit('checkout', { title, url });
  const wa = (text) => `${business.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <section id="packages" className="sec fit packages on-light" aria-labelledby="pk-h">
      <div className="grid">
        <div className="pk-left">
          <div>
            <h2 id="pk-h" className="disp h2">Packages.</h2>
            <p className="muted" style={{ marginTop: 8 }}>Start with three classes. All prices in IDR, tax included.</p>
          </div>
          <article className="intro-card" aria-labelledby="intro-h">
            <div className="ph"><img src="/img/ugc-3.webp" alt="Grip socks and a pink ball against the red wall" loading="lazy" /></div>
            <div className="txt">
              <p className="big"><sup>IDR</sup>650K</p>
              <p className="small" id="intro-h"><b>Intro offer for new members:</b> 217K a class, 3 classes in 7 days</p>
              <ul className="ticks">
                <li>Any 3 Mat, Barre, Infrared or Reformer group classes</li>
                <li>Valid 7 days from purchase</li>
              </ul>
              <p className="free">Sign up for a monthly membership within the 7 days and it&apos;s free.</p>
              <button className="btn btn-ink" onClick={() => buy(checkout.intro.title, checkout.intro.url)}>Start with 3 classes</button>
            </div>
          </article>
        </div>

        <div className="pk-right">
          <article className="unl" aria-labelledby="unl-h">
            <div className="ph"><img src="/img/ugc-7.webp" alt="Two members with a pink ring and ball" loading="lazy" /></div>
            <div className="txt">
              <div className="seg" role="group" aria-label="Membership length">
                <button aria-pressed={plan === '1m'} onClick={() => setPlan('1m')}>1 month</button>
                <button aria-pressed={plan === '3m'} onClick={() => setPlan('3m')}>3 months</button>
              </div>
              <h3 id="unl-h" className="disp name">{u.name}</h3>
              <div className="priceroll"><PriceRoll value={u.price} /><span className="per">{u.per}</span></div>
              <ul className="ticks">
                <li>Unlimited Reformer and Mat, Barre and Infrared group classes</li>
                <li>{u.valid}</li>
                <li>Late cancellation and no-show fees apply</li>
              </ul>
              <button className="btn btn-blush" onClick={() => buy(u.name, u.url)}>Join unlimited</button>
            </div>
          </article>

          <div className="credits">
            <div className="tabs" role="tablist" aria-label="Class credits">
              {tabs.map((t, i) => (
                <button key={t} role="tab" id={`ct-${i}`} aria-controls={`cp-${i}`} aria-selected={tab === i} onClick={() => setTab(i)}>{t}</button>
              ))}
            </div>
            {credits.map((c, i) => (
              <div key={c.tab} className="tabpanel" role="tabpanel" id={`cp-${i}`} aria-labelledby={`ct-${i}`} hidden={tab !== i}>
                {c.rows.map((r) => (
                  <div className="crow" key={r.n}>
                    <b>{r.n}{r.best && <span className="pill">Best value</span>}</b>
                    <span className="note">{r.note}</span>
                    <span className="p">{r.price}</span>
                    {r.url ? (
                      <button className="btn btn-ink btn-sm" onClick={() => buy(`${c.tab}, ${r.n}`, r.url)} aria-label={`Buy ${c.tab}, ${r.n}, ${r.price}`}>Buy</button>
                    ) : (
                      <a className="btn btn-line btn-sm" href={wa(`Hi TCC, I'd like to book: ${r.n} (IDR ${r.price}).`)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${r.n} on WhatsApp`}>Ask us</a>
                    )}
                  </div>
                ))}
              </div>
            ))}
            <div className="tabpanel" role="tabpanel" id={`cp-${credits.length}`} aria-labelledby={`ct-${credits.length}`} hidden={tab !== credits.length}>
              <p className="terms">{terms}</p>
            </div>
            <div className="cr-foot">
              <span>No membership needed. The more you buy, the less each class costs.</span>
              <button className="linkbtn" style={{ color: 'var(--ink)' }} onClick={() => buy(checkout.gift.title, checkout.gift.url)}>Buy a gift card</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
