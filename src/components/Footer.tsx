import React from 'react';
import { Facebook as FacebookIcon, Instagram as InstagramIcon, Linkedin as LinkedinIcon, Twitter as TwitterIcon, Phone as PhoneIcon, Mail as MailIcon, MapPin as MapPinIcon } from 'lucide-react';
export const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <footer className="bg-[#003366] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-['Montserrat',sans-serif] text-xl font-bold mb-4">
              Nikunj Arora
            </h3>
            <p className="text-gray-300 mb-4">
              Your trusted real estate partner in Delhi NCR. Specializing in
              luxury properties and commercial spaces.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
                <TwitterIcon size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-['Montserrat',sans-serif] text-xl font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition-colors">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('listings')} className="text-gray-300 hover:text-white transition-colors">
                  Listings
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="text-gray-300 hover:text-white transition-colors">
                  Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-['Montserrat',sans-serif] text-xl font-bold mb-4">
              Property Types
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Residential Properties
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Commercial Spaces
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Luxury Villas
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Builder Floors
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-['Montserrat',sans-serif] text-xl font-bold mb-4">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <PhoneIcon size={18} className="mr-3 mt-1 text-[#D4AF37]" />
                <span>+91 844 913 3851</span>
              </li>
              <li className="flex items-start">
                <MailIcon size={18} className="mr-3 mt-1 text-[#D4AF37]" />
                <span>nikunj.arora@realestate.com</span>
              </li>
              <li className="flex items-start">
                <MapPinIcon size={18} className="mr-3 mt-1 text-[#D4AF37]" />
                <span>Office in Dwarka, New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Nikunj Arora Real Estate. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>;
};