import React from 'react';
import { Award, Home, Users, Clock } from 'lucide-react';
export const AboutSection = () => {
  return <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat',sans-serif] text-3xl md:text-4xl font-bold text-[#003366] mb-4">
            About Nikunj Arora
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="font-['Montserrat',sans-serif] text-2xl font-semibold text-[#003366] mb-4">
              Your Trusted Real Estate Partner
            </h3>
            <p className="text-gray-700 mb-6">
              With over 10 years of experience in the Delhi real estate market,
              I specialize in helping clients find their perfect property match,
              whether it's a luxury apartment in Dwarka or a commercial space in
              South Delhi.
            </p>
            <p className="text-gray-700 mb-6">
              My approach combines deep local market knowledge with personalized
              service, ensuring that each client receives tailored solutions for
              their unique real estate needs. I pride myself on building
              long-term relationships based on trust and exceptional results.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4">
                  <Home size={20} />
                </div>
                <div>
                  <p className="font-semibold">200+</p>
                  <p className="text-sm text-gray-600">Properties Sold</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4">
                  <Users size={20} />
                </div>
                <div>
                  <p className="font-semibold">150+</p>
                  <p className="text-sm text-gray-600">Happy Clients</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-semibold">15+</p>
                  <p className="text-sm text-gray-600">Awards</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="font-semibold">10+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="relative z-10 max-w-xs mx-auto md:max-w-sm">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80" alt="Nikunj Arora - Real Estate Agent" className="w-full h-auto max-h-[400px] object-cover rounded-lg shadow-xl" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#D4AF37]/20 rounded-lg -z-10"></div>
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-[#003366]/10 rounded-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>;
};