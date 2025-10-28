import React from 'react';
import { trainingCards } from '../data/mock';
import { Card } from './ui/card';

const TrainingsSection = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
            TOP TRAININGS WE'RE LOVING.
          </h2>
          <p className="text-xl text-gray-600">Hand-selected resources just for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {trainingCards.map((card) => (
            <Card 
              key={card.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium leading-snug hover:text-[#f6ad55] transition-colors">
                  {card.title}
                </h3>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-600">
            Fill up on our most popular content or check out the{' '}
            <a href="#blog" className="text-[#f6ad55] hover:underline font-medium">
              blog &gt;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrainingsSection;