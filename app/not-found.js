export const metadata = { title: 'Page not found | The Collective Club' };

export default function NotFound() {
  return (
    <main className="nf">
      <div>
        <img src="/img/tcc-white.png" alt="TCC Bali" width="1208" height="500" style={{ height: 56, width: 'auto', margin: '0 auto 28px' }} />
        <h1 className="disp h1">This page moved.</h1>
        <p>Everything about The Collective Club now lives on one page.</p>
        <a className="btn btn-blush" href="/">Back to the club</a>
      </div>
    </main>
  );
}
