import React, { useEffect, useState } from 'react';
import { Menu as MenuIcon, X as XIcon, Home as HomeIcon, User as UserIcon, Building as BuildingIcon, Star as StarIcon, Phone as PhoneIcon } from 'lucide-react';
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };
  return <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white shadow-md py-2">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-[#003366] font-['Montserrat',sans-serif] font-bold text-2xl">
              Nikunj Arora
            </span>
            <span className="hidden md:block ml-2 text-[#D4AF37] text-sm">
              Real Estate Professional
            </span>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-[#003366] hover:text-[#D4AF37] transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[#003366] hover:text-[#D4AF37] transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('listings')} className="text-[#003366] hover:text-[#D4AF37] transition-colors font-medium">
              Listings
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-[#003366] hover:text-[#D4AF37] transition-colors font-medium">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#003366] hover:text-[#D4AF37] transition-colors font-medium">
              Contact
            </button>
          </div>
          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#003366]" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isOpen && <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col space-y-4 px-4 py-6">
            <button onClick={() => scrollToSection('home')} className="flex items-center text-[#003366] hover:text-[#D4AF37] transition-colors py-2">
              <HomeIcon size={18} className="mr-2" /> Home
            </button>
            <button onClick={() => scrollToSection('about')} className="flex items-center text-[#003366] hover:text-[#D4AF37] transition-colors py-2">
              <UserIcon size={18} className="mr-2" /> About
            </button>
            <button onClick={() => scrollToSection('listings')} className="flex items-center text-[#003366] hover:text-[#D4AF37] transition-colors py-2">
              <BuildingIcon size={18} className="mr-2" /> Listings
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="flex items-center text-[#003366] hover:text-[#D4AF37] transition-colors py-2">
              <StarIcon size={18} className="mr-2" /> Testimonials
            </button>
            <button onClick={() => scrollToSection('contact')} className="flex items-center text-[#003366] hover:text-[#D4AF37] transition-colors py-2">
              <PhoneIcon size={18} className="mr-2" /> Contact
            </button>
          </div>
        </div>}
    </nav>;
};