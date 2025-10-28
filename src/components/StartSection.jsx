import React from 'react';
import { Button } from './ui/button';

const StartSection = () => {
  return (
    <section 
      className="relative py-32 px-6 flex items-center justify-center text-white"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1504738165310-a8d01a22fbbd?auto=format&fit=crop&w=1920)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
          NOT SURE WHERE TO START?
        </h2>
        <p className="text-lg md:text-xl mb-4">
          Real talk: there is a <em>lot</em> to know in food photography. If you're trying to figure out where to start on your own journey and you're looking for guidance
        </p>
        <p 
          className="text-3xl md:text-4xl mb-8"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          this is for you
        </p>
        <Button 
          className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg font-medium transition-all"
        >
          START HERE
        </Button>
      </div>
    </section>
  );
};

export default StartSection;