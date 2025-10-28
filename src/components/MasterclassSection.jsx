import React from 'react';
import { Button } from './ui/button';

const MasterclassSection = () => {
  return (
    <section className="py-20 px-6 bg-[#f7f3ef]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1564564733489-4f90308b0f7f?auto=format&fit=crop&w=800"
              alt="Food Photography Masterclass"
              className="w-full rounded-lg shadow-xl"
            />
          </div>

          {/* Right Content */}
          <div>
            <p 
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Masterclasses in
            </p>
            <h2 className="text-5xl md:text-6xl font-light tracking-wide mb-8">
              Food Photography
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Establish or expand your skills in composition and styling, editing, retouching and tethering while mastering your own personal style of food photography.
            </p>
            <Button className="bg-[#f6ad55] hover:bg-[#ed8936] text-black px-8 py-6 text-lg font-medium transition-all">
              Shop Courses
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MasterclassSection;