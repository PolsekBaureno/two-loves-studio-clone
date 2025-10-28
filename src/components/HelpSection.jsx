import React from 'react';
import { helpOptions } from '../data/mock';

const HelpSection = () => {
  return (
    <section className="py-20 px-6 bg-[#f7f3ef]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light text-center mb-16">
          How we can help
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {helpOptions.map((option) => (
            <div key={option.id} className="text-center">
              <h3 className="text-2xl font-medium mb-4">{option.title}</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {option.description}
              </p>
              <a
                href={option.link}
                className="text-[#f6ad55] hover:text-[#ed8936] font-medium transition-colors"
              >
                {option.linkText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HelpSection;