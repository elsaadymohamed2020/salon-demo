import { ThemeProvider } from '@/context/ThemeContext';
import { LangProvider } from '@/context/LangContext';
import { BookingProvider } from '@/context/BookingContext';
import Providers from '@/components/providers';
import ScrollProgress from '@/components/magic/scroll-progress';
import DemoBar from '@/components/DemoBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Team from '@/components/Team';
import Visit from '@/components/Visit';
import Booking from '@/components/Booking';
import BotDemo from '@/components/BotDemo';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BookingProvider>
          <Providers>
            <ScrollProgress />
            <DemoBar />
            <Nav />
            <main>
              <Hero />
              <Services />
              <Gallery />
              <About />
              <Team />
              <Testimonials />
              <Booking />
              <BotDemo />
              <Features />
              <Visit />
            </main>
            <Footer />
            <FloatingWhatsApp />
          </Providers>
        </BookingProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
