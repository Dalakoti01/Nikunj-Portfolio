import React from 'react';
import { ArrowRight as ArrowRightIcon } from 'lucide-react';
export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="home" className="relative h-[80vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/80 to-black/50 z-10"></div>
        <img src="https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Luxury property in New Delhi" className="w-full h-full object-cover" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          <h1 className="font-['Montserrat',sans-serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Find Your Dream Home in Delhi
          </h1>
          <p className="text-lg md:text-xl text-[#F8F6F0] mb-8 max-w-2xl">
            Premium properties and personalized service with Nikunj Arora, your
            trusted real estate professional in Delhi NCR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => scrollToSection('listings')} className="bg-[#D4AF37] hover:bg-[#c19d2a] text-white font-medium py-3 px-6 rounded-md transition-colors duration-300 flex items-center justify-center">
              View Listings <ArrowRightIcon size={18} className="ml-2" />
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-transparent hover:bg-white/10 text-white border-2 border-white font-medium py-3 px-6 rounded-md transition-colors duration-300">
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>;
};