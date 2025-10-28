import React from 'react';
import { brandLogos } from '../data/mock';

const BrandsSection = () => {
  return (
    <section className="py-20 px-6 bg-white border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-12">
          Brands I've Partnered With
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-12">
          {brandLogos.map((brand, index) => (
            <div 
              key={index}
              className="text-2xl font-semibold text-gray-400 hover:text-gray-600 transition-colors"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;