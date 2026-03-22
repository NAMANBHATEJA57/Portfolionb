import React from 'react';

import img1 from '../assets/Images1.png';
import img2 from '../assets/Images2.png';
import img3 from '../assets/Images3.png';
import img4 from '../assets/Images4.png';
import img5 from '../assets/Images5.png';
import img6 from '../assets/Images6.png';
import img7 from '../assets/Images7.png';
import img8 from '../assets/Images8.png';

const Polaroid = ({ img, rotation, tapeRotation, top, left, width, height, zIndex }) => (
  <div 
    className={`absolute flex flex-col items-center ${rotation} ${zIndex} transition-transform duration-500 hover:scale-[1.02] hover:z-[100] cursor-pointer`} 
    style={{ 
      top, left, width, height,
      padding: '16px 16px 64px 16px',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #EFEFEF 100%)',
      boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.08), inset 0px 0px 4px rgba(0,0,0,0.02)',
      border: '1px solid rgba(0,0,0,0.05)'
    }}
  >
    {/* Masking Tape Overlay */}
    <div 
      className={`absolute -top-[18px] left-[50%] ml-[-40px] w-[80px] h-[36px] bg-[#D4D5D8] opacity-80 mix-blend-multiply shadow-sm ${tapeRotation}`} 
      style={{
        clipPath: 'polygon(0% 4%, 100% 0%, 96% 100%, 4% 96%)'
      }}
    />
    
    {/* Photo Container */}
    <div className="w-full h-full relative overflow-hidden shadow-[inset_0px_0px_12px_rgba(0,0,0,0.15)] bg-neutral-100 flex items-center justify-center">
      <img src={img} alt="Life frame" className="absolute inset-0 w-full h-full object-cover" />
    </div>
  </div>
);

const LifeFrames = () => {
  const frames = [
    // Column 1 (Left: 20px)
    { img: img1, rotation: '-rotate-2', tapeRotation: 'rotate-1', top: '0px', left: '20px', width: '360px', height: '420px', zIndex: 'z-[10]' }, // Food
    { img: img3, rotation: 'rotate-1', tapeRotation: '-rotate-1', top: '460px', left: '20px', width: '360px', height: '420px', zIndex: 'z-[20]' }, // Temple
    { img: img5, rotation: '-rotate-1', tapeRotation: 'rotate-2', top: '920px', left: '20px', width: '360px', height: '420px', zIndex: 'z-[30]' }, // Lattice
    { img: img7, rotation: 'rotate-2', tapeRotation: '-rotate-1', top: '1380px', left: '20px', width: '360px', height: '420px', zIndex: 'z-[40]' }, // Mountains

    // Column 2 (Right: 420px)
    { img: img2, rotation: 'rotate-2', tapeRotation: '-rotate-1', top: '40px', left: '420px', width: '360px', height: '420px', zIndex: 'z-[10]' }, // Statue
    { img: img4, rotation: '-rotate-2', tapeRotation: 'rotate-1', top: '500px', left: '420px', width: '360px', height: '420px', zIndex: 'z-[20]' }, // Ceiling
    { img: img6, rotation: 'rotate-1', tapeRotation: '-rotate-2', top: '960px', left: '420px', width: '360px', height: '420px', zIndex: 'z-[30]' }, // Pot
    { img: img8, rotation: '-rotate-2', tapeRotation: 'rotate-1', top: '1420px', left: '420px', width: '360px', height: '420px', zIndex: 'z-[40]' }, // Aarti
  ];

  return (
    <div className="flex flex-col items-start relative shrink-0 w-full font-inter" id="life-frames">
      {/* Title Section */}
      <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full mb-[80px] border-b border-dashed border-[#2F5BFF]/20 pb-[24px]">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-[42px] m-0">
          A few frames from life outside design
        </h2>
        <p className="font-inter text-[#333334] text-[18px] leading-[29.3px] m-0">
          I believe good design comes from observing life closely.... not just screens.
        </p>
      </div>

      {/* Sprawling Stacked Polaroid Grid Container */}
      <div className="relative w-full h-[1880px]">
        {frames.map((frame, index) => (
          <Polaroid key={index} {...frame} />
        ))}
      </div>
    </div>
  );
};

export default LifeFrames;
