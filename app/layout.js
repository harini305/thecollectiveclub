import localFont from 'next/font/local';
import './globals.css';

// Font 1: Archivo (OFL) at width 125%, standing in for Horizon, the TCC logo font.
const display = localFont({
  src: './fonts/Archivo.woff2',
  variable: '--f-display',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});
// Font 2: Jost (OFL), the studio's own body font.
const body = localFont({
  src: './fonts/Jost.woff2',
  variable: '--f-body',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://thecollective-club.com'),
  title: 'Reformer, Infrared Mat & Barre Pilates in Ubud, Bali | The Collective Club',
  description: 'Reformer, infrared heated Mat and Barre Pilates in Peliatan, Ubud, Bali. New here? Any 3 classes in 7 days for IDR 650K.',
  openGraph: {
    title: 'The Collective Club · Pilates in Ubud, Bali',
    description: 'Reformer, infrared heated Mat and Barre Pilates in Peliatan, Ubud, Bali. New here? Any 3 classes in 7 days for IDR 650K.',
    images: ['/img/og-image.jpg'],
  },
};

export const viewport = { themeColor: '#A40000' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if('scrollRestoration' in history)history.scrollRestoration='manual';",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
