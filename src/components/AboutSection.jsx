import React from 'react';
import { Button } from './ui/button';

const AboutSection = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1504473089979-b1c4993a9653?auto=format&fit=crop&w=600"
              alt="Rachel - Food Photographer"
              className="w-full rounded-lg shadow-xl"
            />
          </div>

          {/* Right Content */}
          <div>
            <p className="text-sm tracking-widest text-gray-600 mb-2">Hi friend</p>
            <h2 
              className="text-5xl md:text-6xl mb-6"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              I'm Rachel
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Professional food photographer and the founder of Two Loves Studio, a site that blends my passions for food and photography.
            </p>
            <Button className="bg-[#f6ad55] hover:bg-[#ed8936] text-black px-8 py-6 text-lg font-medium transition-all">
              About Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;