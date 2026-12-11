'use client';
import { useEffect, useRef, useState } from 'react';
import { on } from '@/lib/bus';

// One shared <dialog>: tour videos, the café clip + menu, and Momence checkout (framed on-site).
export default function Overlays() {
  const ref = useRef(null);
  const [view, setView] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const open = (v) => { setLoaded(false); setView(v); };
    const offs = [
      on('video', (d) => open({ kind: d.cafe ? 'cafe' : 'video', ...d })),
      on('menu', () => open({ kind: 'menu', title: 'Café menu' })),
      on('checkout', (d) => open({ kind: 'checkout', ...d })),
    ];
    return () => offs.forEach((f) => f());
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (view && !d.open) d.showModal();
    if (!view && d.open) d.close();
  }, [view]);

  const close = () => setView(null);

  return (
    <dialog
      ref={ref}
      className="dlg"
      aria-label={view?.title || 'Dialog'}
      onClose={close}
      onCancel={close}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      {view && (
        <div className={`dlg-box${view.kind === 'menu' || view.kind === 'checkout' ? ' narrow' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="dlg-top">
            <h2 className="disp">{view.title}</h2>
            <button className="dlg-x" onClick={close} aria-label="Close" autoFocus>×</button>
          </div>

          {view.kind === 'video' && (
            <div className="dlg-video">
              <video src={view.video} poster={view.poster} controls autoPlay playsInline />
            </div>
          )}

          {view.kind === 'cafe' && (
            <div className="dlg-cafe">
              <video src={view.video} poster={view.poster} controls autoPlay playsInline loop />
              <div>
                <p>Grab a coffee before class, or stay a while after. The full café menu is right here.</p>
                <button className="btn btn-blush" onClick={() => setView({ kind: 'menu', title: 'Café menu', back: view })}>View the café menu</button>
              </div>
            </div>
          )}

          {view.kind === 'menu' && (
            <>
              <div className="dlg-menu" tabIndex={0} aria-label="Café menu, scrollable">
                <img src="/img/cafe-menu.webp" alt="The Collective Club café menu" width="1200" height="3406" />
              </div>
              {view.back && <button className="linkbtn" style={{ color: 'var(--blush)', alignSelf: 'flex-start' }} onClick={() => setView(view.back)}>Back to the café clip</button>}
            </>
          )}

          {view.kind === 'checkout' && (
            <>
              <div className="dlg-co">
                {!loaded && <div className="ld">Loading secure checkout…</div>}
                <iframe src={view.url} title={`${view.title} checkout`} onLoad={() => setLoaded(true)} allow="payment" />
              </div>
              <p className="dlg-note">Checkout runs on Momence&apos;s secure page, right here. All prices in IDR, tax and service included.</p>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
