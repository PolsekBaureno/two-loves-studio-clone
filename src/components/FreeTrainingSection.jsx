import React from 'react';
import { Button } from './ui/button';

const FreeTrainingSection = () => {
  return (
    <section className="py-20 px-6 bg-[#f7f3ef]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="bg-[#4a5568] rounded-lg p-8 text-white text-center">
              <p className="text-sm tracking-widest mb-2">Free Training</p>
              <h3 
                className="text-5xl md:text-6xl mb-8"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                free
              </h3>
              <div className="bg-white rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1509817410700-c52fbaa2edfb?auto=format&fit=crop&w=600"
                  alt="7-Day Food Photography Training"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="text-sm tracking-widest text-gray-600 mb-2">Free Training</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
              Simple Artificial Light Setup
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Create bright and airy or dramatic and moody photos with this simple lighting setup that mimics natural window light.
            </p>
            <Button className="bg-[#4a5568] hover:bg-[#2d3748] text-white px-8 py-6 text-lg transition-all">
              Watch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeTrainingSection;