import React, { useState, useEffect } from 'react';
import { Search, User } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'START HERE', href: '#start' },
    { label: 'FREEBIES', href: '#freebies' },
    { label: 'ABOUT', href: '#about' },
    { label: "LET'S LEARN", href: '#learn' },
    { label: 'YOUTUBE', href: '#youtube' },
    { label: 'MY GEAR', href: '#gear' },
    { label: 'EBOOKS + SHOP', href: '#shop' }
  ];

  return (
    <header 
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-4xl font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>
              Two Loves Studio
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-sm font-medium hover:text-gray-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Button className="bg-[#4a5568] hover:bg-[#2d3748] text-white px-6">
              COURSES
            </Button>
            <button className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
              <User className="w-5 h-5 text-[#f6ad55]" />
              <span>STUDENT LOGIN</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;