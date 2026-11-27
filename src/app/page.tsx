import { ThemeProvider } from '@/context/ThemeContext';
import { LangProvider } from '@/context/LangContext';
import { BookingProvider } from '@/context/BookingContext';
import Providers from '@/components/providers';
import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import ScrollProgress from '@/components/magic/scroll-progress';
import DemoBar from '@/components/DemoBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Ribbon from '@/components/Ribbon';
import Services from '@/components/Services';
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

export default function Home() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BookingProvider>
          <Providers>
            <Preloader />
            <ScrollProgress />
            <DemoBar />
            <Nav />
            <main>
              <Hero />
              <Ribbon />
              <Services />
              <About />
              <Gallery />
              <Team />
              <Testimonials />
              <Journal />
              <Booking />
              <BotDemo />
              <Visit />
            </main>
            <Footer />
            <FloatingWhatsApp />
            <Cursor />
            <div aria-hidden className="grain" />
          </Providers>
        </BookingProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
