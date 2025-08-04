import React, { useEffect, createElement } from 'react';
import { MapPin as MapPinIcon, Phone as PhoneIcon, Mail as MailIcon, Clock as ClockIcon } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
export const ContactSection = () => {
  // Add Leaflet CSS
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    link.crossOrigin = '';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);
  // Dwarka, New Delhi coordinates
  const position: [number, number] = [28.5823, 77.05];
  return <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat',sans-serif] text-3xl md:text-4xl font-bold text-[#003366] mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about a property or need assistance? I'm here to
            help!
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-[#F8F6F0] rounded-lg p-8 shadow-sm mb-8">
              <h3 className="font-['Montserrat',sans-serif] text-2xl font-semibold text-[#003366] mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4 flex-shrink-0">
                    <MapPinIcon size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#003366] mb-1">
                      Office Address
                    </h4>
                    <p className="text-gray-600">Dwarka, New Delhi, India</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4 flex-shrink-0">
                    <PhoneIcon size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#003366] mb-1">
                      Phone Number
                    </h4>
                    <p className="text-gray-600">+91 844 913 3851</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4 flex-shrink-0">
                    <MailIcon size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#003366] mb-1">
                      Email Address
                    </h4>
                    <p className="text-gray-600">nikunj.arora@realestate.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[#003366]/10 flex items-center justify-center text-[#003366] mr-4 flex-shrink-0">
                    <ClockIcon size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#003366] mb-1">
                      Working Hours
                    </h4>
                    <p className="text-gray-600">
                      Monday - Saturday: 9:00 AM - 7:00 PM
                    </p>
                    <p className="text-gray-600">Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-sm">
              {typeof window !== 'undefined' && <MapContainer center={position} zoom={14} style={{
              height: '100%',
              width: '100%'
            }}>
                  <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={position}>
                    <Popup>
                      Nikunj Arora Real Estate
                      <br />
                      Dwarka, New Delhi
                    </Popup>
                  </Marker>
                </MapContainer>}
            </div>
          </div>
          <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-100">
            <h3 className="font-['Montserrat',sans-serif] text-2xl font-semibold text-[#003366] mb-6">
              Send Me a Message
            </h3>
            <form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#003366]/50 focus:border-[#003366]" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#003366]/50 focus:border-[#003366]" placeholder="Your email" />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input type="tel" id="phone" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#003366]/50 focus:border-[#003366]" placeholder="Your phone number" />
              </div>
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input type="text" id="subject" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#003366]/50 focus:border-[#003366]" placeholder="What is this regarding?" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#003366]/50 focus:border-[#003366]" placeholder="How can I help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#003366] hover:bg-[#002347] text-white font-medium py-3 px-6 rounded-md transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>;
};