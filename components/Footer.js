import { business, nav } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-row">
        <a href="#top" aria-label="Back to top"><img src="/img/tcc-white.png" alt="TCC Bali" width="1208" height="500" /></a>
        <nav aria-label="Footer">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href="#book">Book</a>
        </nav>
        <div className="contact">
          <a href={business.tel}>{business.phone}</a>
          <a className="em" href={`mailto:${business.email}`}>{business.email}</a>
          <a className="ig" href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label="The Collective Club on Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          </a>
        </div>
      </div>
      <div className="ftr-base">
        <span>© 2026 The Collective Club (TCC), {business.address}</span>
        <span>Prices in IDR, tax and service included</span>
      </div>
    </footer>
  );
}
