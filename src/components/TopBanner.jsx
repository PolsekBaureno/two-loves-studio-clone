import React from 'react';
import { Button } from './ui/button';

const TopBanner = () => {
  return (
    <div className="bg-[#4a5568] text-white py-3 px-4 text-center">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-sm">
        <span>
          Charge what you're worth with these robust{' '}
          <span className="font-semibold">pricing tips and strategies.</span>{' '}
          20+ page <span className="font-semibold">FREE GUIDE.</span>
        </span>
        <Button 
          className="bg-[#f6ad55] hover:bg-[#ed8936] text-black font-semibold px-6 py-2 rounded-sm transition-colors"
        >
          GET YOUR COPY
        </Button>
      </div>
    </div>
  );
};

export default TopBanner;