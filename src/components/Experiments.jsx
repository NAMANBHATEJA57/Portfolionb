import React from 'react';
import thumbnailGoodspace from '../assets/thumbnail_Goodspace.png';

const Experiments = () => {
  return (
    <div className="flex flex-col gap-[24px] items-start relative w-full font-inter" id="experiments">
      {/* Header */}
      <div className="border-b-[0.8px] border-dashed border-blue-opacity-20 flex flex-col gap-[16px] pb-[16px] w-full">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-none">Exploring AI, one small idea at a time</h2>
        <p className="text-[#333334] text-[18px]">Lately, I’ve been exploring how AI can quietly improve everyday experiences, small ideas, quick builds, and a lot of curiosity</p>
      </div>

      {/* Experiment Card (Row Layout) */}
      <div 
        className="flex gap-[24px] items-center p-[12px] relative shadow-[0_4px_12px_rgba(0,0,0,0.08)] shrink-0 w-full rounded-sm"
        style={{ backgroundImage: "linear-gradient(168deg, rgb(255, 255, 255) 0%, rgb(240, 240, 240) 100%)" }}
      >
        {/* Left Side: Thumbnail */}
        <div className="aspect-[349/180] flex-1 relative overflow-hidden rounded-[4px] bg-neutral-200">
          <img 
            src={thumbnailGoodspace} 
            alt="Dearly Postcard App" 
            className="absolute inset-0 max-w-none object-cover size-full transition-transform duration-700 hover:scale-105" 
          />
        </div>

        {/* Right Side: Details */}
        <div className="flex flex-[1_0_0] flex-col gap-[8px] items-start relative pr-[12px]">
          <h3 className="font-instrument text-[32px] text-blue-500-base leading-[30px]">Dearly, Postcard App</h3>
          <p className="text-[18px] text-neutral-900 leading-[24px]">
            Crafted a personalized postcard app, enabling users to share unique moments with loved ones through custom designs and heartfelt messages.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Experiments;
