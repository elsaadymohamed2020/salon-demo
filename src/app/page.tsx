import { ThemeProvider } from '@/context/ThemeContext';
import { LangProvider } from '@/context/LangContext';
import { BookingProvider } from '@/context/BookingContext';
import DemoBar from '@/components/DemoBar';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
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
          <DemoBar />
          <Nav />
          <main>
            <Hero />
            <Services />
            <Gallery />
            <About />
            <Testimonials />
            <Visit />
            <Booking />
            <BotDemo />
            <Features />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </BookingProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
