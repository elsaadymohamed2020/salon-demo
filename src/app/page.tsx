import { BookingProvider } from '@/context/BookingContext';
import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import ScrollProgress from '@/components/magic/scroll-progress';
import DemoBar from '@/components/DemoBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Ribbon from '@/components/Ribbon';
import Services from '@/components/Services';
import Offers from '@/components/Offers';
import Shop from '@/components/Shop';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Journal from '@/components/Journal';
import Booking from '@/components/Booking';
import BotDemo from '@/components/BotDemo';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

/* Public salon website. Theme, language and the shared demo store come from app/layout.tsx. */
export default function Home() {
  return (
    <BookingProvider>
      <Preloader />
      <ScrollProgress />
      <DemoBar />
      <Nav />
      <main>
        <Hero />
        <Ribbon />
        <Services />
        <Offers />
        <About />
        <Gallery />
        <Team />
        <Testimonials />
        <Shop />
        <Journal />
        <Booking />
        <BotDemo />
        <Visit />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Cursor />
      <div aria-hidden className="grain" />
    </BookingProvider>
  );
}
