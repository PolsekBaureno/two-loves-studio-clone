import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#4a5568] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-[#f6ad55] transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#f6ad55] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#f6ad55] transition-colors">
                  Work With Me
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#blog" className="hover:text-[#f6ad55] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#f6ad55] transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#freebies" className="hover:text-[#f6ad55] transition-colors">
                  Freebies
                </a>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <a href="#ebooks" className="hover:text-[#f6ad55] transition-colors">
                  Ebooks
                </a>
              </li>
              <li>
                <a href="#presets" className="hover:text-[#f6ad55] transition-colors">
                  Presets
                </a>
              </li>
              <li>
                <a href="#gear" className="hover:text-[#f6ad55] transition-colors">
                  My Gear
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="#instagram" className="hover:text-[#f6ad55] transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#youtube" className="hover:text-[#f6ad55] transition-colors">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#pinterest" className="hover:text-[#f6ad55] transition-colors">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-600 pt-8 text-center">
          <p className="text-sm">
            &copy; {currentYear} Two Loves Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;