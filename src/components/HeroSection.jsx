import React from 'react';

const HeroSection = () => {
  return (
    <section 
      className="relative h-[500px] flex items-center justify-center text-white"
      style={{
        backgroundImage: 'url(https://images.pexels.com/photos/7206193/pexels-photo-7206193.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6">
          TAKE INCREDIBLE PHOTOS THAT LOOK GOOD ENOUGH TO{' '}
          <span 
            className="font-bold italic"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Eat
          </span>
        </h1>
        <p className="text-lg md:text-xl font-light mt-4">
          expand your passion for food photography with these pro tips, resources, and classes.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;