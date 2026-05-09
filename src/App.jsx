import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Collections from './components/Collections';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navbar />
      <Hero />
      <About />
      <Collections />
      <Services />
      <Gallery />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
