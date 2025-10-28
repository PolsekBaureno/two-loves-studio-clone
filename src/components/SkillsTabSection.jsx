import React, { useState } from 'react';
import { skillTabs } from '../data/mock';
import { Button } from './ui/button';

const SkillsTabSection = () => {
  const [activeTab, setActiveTab] = useState('lighting');

  const currentTab = skillTabs.find(tab => tab.id === activeTab);
  const nextTab = () => {
    const currentIndex = skillTabs.findIndex(tab => tab.id === activeTab);
    const nextIndex = (currentIndex + 1) % skillTabs.length;
    setActiveTab(skillTabs[nextIndex].id);
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-8">
            What's your next skill?
          </h2>
          
          {/* Tabs */}
          <div className="flex justify-center gap-8 mb-12">
            {skillTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-lg font-medium pb-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#f6ad55] text-black'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {currentTab && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <p 
                className="text-4xl mb-4"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Let's go!
              </p>
              <h3 className="text-5xl md:text-6xl font-light tracking-wide mb-8">
                {currentTab.title}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {currentTab.description}
              </p>
              <div className="flex gap-4">
                <Button className="bg-[#4a5568] hover:bg-[#2d3748] text-white px-8 py-6 text-lg transition-all">
                  Learn More
                </Button>
                <Button 
                  onClick={nextTab}
                  variant="outline" 
                  className="border-[#4a5568] text-[#4a5568] hover:bg-[#4a5568] hover:text-white px-8 py-6 text-lg transition-all"
                >
                  Next &gt;
                </Button>
              </div>
            </div>

            {/* Right Images */}
            <div className="grid grid-cols-2 gap-4">
              <img
                src={currentTab.image1}
                alt={`${currentTab.title} example 1`}
                className="w-full rounded-lg shadow-lg"
              />
              <img
                src={currentTab.image2}
                alt={`${currentTab.title} example 2`}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsTabSection;