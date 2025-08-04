import React from 'react';
import { Star as StarIcon, Quote as QuoteIcon } from 'lucide-react';
export const TestimonialsSection = () => {
  const testimonials = [{
    id: 1,
    name: 'Rajiv Sharma',
    position: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80',
    text: 'Nikunj helped me find the perfect commercial space for my business in Connaught Place. His knowledge of the market and negotiation skills saved me a significant amount on the final deal.',
    rating: 5
  }, {
    id: 2,
    name: 'Priya Malhotra',
    position: 'IT Professional',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80',
    text: 'Working with Nikunj to find our family home in Dwarka was a pleasure. He understood our requirements perfectly and showed us properties that matched our needs and budget. Highly recommend!',
    rating: 5
  }, {
    id: 3,
    name: 'Amit Kapoor',
    position: 'Doctor',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    text: "Nikunj's expertise in the Delhi real estate market is unmatched. He helped me invest in a property that has appreciated significantly in just two years. His advice was invaluable.",
    rating: 5
  }, {
    id: 4,
    name: 'Sunita Reddy',
    position: 'Entrepreneur',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=988&q=80',
    text: 'I was looking for a luxury apartment in South Delhi and Nikunj made the entire process smooth and stress-free. He has an eye for quality properties and ensures all details are taken care of.',
    rating: 4
  }];
  return <section id="testimonials" className="py-20 bg-[#003366] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat',sans-serif] text-3xl md:text-4xl font-bold mb-4">
            What My Clients Say
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map(testimonial => <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-lg relative overflow-hidden">
              <div className="absolute top-4 right-4 text-[#D4AF37] opacity-20">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.9999 14.1093L16.9497 9.15958L18.3639 10.5738L11.9999 16.9378L5.63599 10.5738L7.0502 9.15958L11.9999 14.1093Z" transform="rotate(180 12 12)" />
                </svg>
              </div>
              <div className="flex items-center mb-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37] mr-4" />
                <div>
                  <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-300">
                    {testimonial.position}
                  </p>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} size={14} className={i < testimonial.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-400'} />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-100 mb-2 italic relative pl-6">
                <span className="absolute left-0 top-0 text-[#D4AF37]">"</span>
                {testimonial.text}
                <span className="text-[#D4AF37]">"</span>
              </p>
            </div>)}
        </div>
        <div className="mt-12 text-center">
          <button className="bg-[#D4AF37] hover:bg-[#c19d2a] text-white font-medium py-3 px-8 rounded-md transition-colors duration-300">
            See More Reviews
          </button>
        </div>
      </div>
    </section>;
};