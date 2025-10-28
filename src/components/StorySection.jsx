import React from 'react';

const StorySection = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-6">
              It's tough,
            </h2>
            <h3 className="text-4xl md:text-5xl font-light tracking-wide mb-8">
              starting from scratch.
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              It can be frustrating to know what you want to create, but lack the skills to make it a reality.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Two Loves Studio exists to share targeted food photography resources and classes that are easy to understand and filled with the tools you need to feel empowered and confident in executing your vision.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1554980291-c3e7cea75872?auto=format&fit=crop&w=800"
              alt="Food photography workspace"
              className="w-full rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;