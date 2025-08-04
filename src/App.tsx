import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ListingsSection } from './components/ListingsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
export function App() {
  return <div className="font-['Open_Sans',sans-serif] bg-[#F8F6F0] text-gray-800">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ListingsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>;
}