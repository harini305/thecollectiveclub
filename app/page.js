import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Club from '@/components/Club';
import Classes from '@/components/Classes';
import Infrared from '@/components/Infrared';
import Packages from '@/components/Packages';
import Book from '@/components/Book';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import Overlays from '@/components/Overlays';
import Motion from '@/components/Motion';
import WhatsApp from '@/components/WhatsApp';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Club />
        <Classes />
        <Infrared />
        <Packages />
        <Book />
        <Visit />
      </main>
      <Footer />
      <WhatsApp />
      <Overlays />
      <Motion />
    </>
  );
}
