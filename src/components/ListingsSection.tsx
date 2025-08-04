import React, { useState } from 'react';
import { MapPinIcon, BedIcon, BathIcon, SquareIcon, ArrowRightIcon } from 'lucide-react';
export const ListingsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const listings = [{
    id: 1,
    title: 'Luxury Apartment in Dwarka',
    type: 'residential',
    price: '₹1.2 Cr',
    location: 'Dwarka, New Delhi',
    bedrooms: 3,
    bathrooms: 2,
    area: '1800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 2,
    title: 'Modern Villa in Vasant Kunj',
    type: 'residential',
    price: '₹5.5 Cr',
    location: 'Vasant Kunj, New Delhi',
    bedrooms: 5,
    bathrooms: 4,
    area: '4200 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 3,
    title: 'Commercial Space in Connaught Place',
    type: 'commercial',
    price: '₹2.8 Cr',
    location: 'Connaught Place, New Delhi',
    area: '2500 sq.ft',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80'
  }, {
    id: 4,
    title: 'Penthouse in South Extension',
    type: 'residential',
    price: '₹7.8 Cr',
    location: 'South Extension, New Delhi',
    bedrooms: 4,
    bathrooms: 4,
    area: '3800 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 5,
    title: 'Office Space in Nehru Place',
    type: 'commercial',
    price: '₹3.5 Cr',
    location: 'Nehru Place, New Delhi',
    area: '3000 sq.ft',
    image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }, {
    id: 6,
    title: 'Builder Floor in Greater Kailash',
    type: 'residential',
    price: '₹4.2 Cr',
    location: 'Greater Kailash, New Delhi',
    bedrooms: 4,
    bathrooms: 3,
    area: '2800 sq.ft',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  }];
  const filteredListings = activeFilter === 'all' ? listings : listings.filter(listing => listing.type === activeFilter);
  return <section id="listings" className="py-20 bg-[#F8F6F0]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat',sans-serif] text-3xl md:text-4xl font-bold text-[#003366] mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover a selection of my finest properties across Delhi NCR
          </p>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4"></div>
        </div>
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-lg p-1 shadow-sm">
            <button onClick={() => setActiveFilter('all')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === 'all' ? 'bg-[#003366] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              All Properties
            </button>
            <button onClick={() => setActiveFilter('residential')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === 'residential' ? 'bg-[#003366] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              Residential
            </button>
            <button onClick={() => setActiveFilter('commercial')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeFilter === 'commercial' ? 'bg-[#003366] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              Commercial
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map(listing => <div key={listing.id} className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2">
              <div className="relative h-60 overflow-hidden">
                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-[#D4AF37] text-white px-3 py-1 rounded-md text-sm font-medium">
                  {listing.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-['Montserrat',sans-serif] text-xl font-semibold text-[#003366] mb-2">
                  {listing.title}
                </h3>
                <div className="flex items-center text-gray-500 mb-4">
                  <MapPinIcon size={16} className="mr-1" />
                  <span className="text-sm">{listing.location}</span>
                </div>
                <div className="flex flex-wrap gap-4 mb-6">
                  {listing.bedrooms && <div className="flex items-center">
                      <BedIcon size={16} className="text-[#003366] mr-2" />
                      <span className="text-sm text-gray-700">
                        {listing.bedrooms} Beds
                      </span>
                    </div>}
                  {listing.bathrooms && <div className="flex items-center">
                      <BathIcon size={16} className="text-[#003366] mr-2" />
                      <span className="text-sm text-gray-700">
                        {listing.bathrooms} Baths
                      </span>
                    </div>}
                  <div className="flex items-center">
                    <SquareIcon size={16} className="text-[#003366] mr-2" />
                    <span className="text-sm text-gray-700">
                      {listing.area}
                    </span>
                  </div>
                </div>
                <button className="w-full bg-[#003366] hover:bg-[#002347] text-white font-medium py-2 px-4 rounded-md transition-colors duration-300 flex items-center justify-center">
                  View Details <ArrowRightIcon size={16} className="ml-2" />
                </button>
              </div>
            </div>)}
        </div>
        <div className="text-center mt-12">
          <button className="inline-flex items-center bg-transparent border-2 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white font-medium py-2 px-6 rounded-md transition-colors duration-300">
            View All Listings <ArrowRightIcon size={16} className="ml-2" />
          </button>
        </div>
      </div>
    </section>;
};