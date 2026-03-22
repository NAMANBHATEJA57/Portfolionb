import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import footerSvg from '../assets/Footer.svg';

// Placeholder Images provided by User
import sample from '../assets/Sample.png';
import sample1 from '../assets/Sample 1.png';
import sample2 from '../assets/Sample 2.png';
import Experiments from '../components/Experiments';

const scrollingCss = `
  @keyframes scrollLoop {
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-50% - 12px)); }
  }
  .animate-scroll {
    animation: scrollLoop linear infinite;
    will-change: transform;
  }
  .animate-scroll:hover {
    animation-play-state: paused;
  }
`;

const Work = () => {
  return (
    <>
      <style>{scrollingCss}</style>
      <div className="flex flex-col items-center justify-start relative w-full pb-[280px]">
        {/* Centered Scrolling Content Area */}
        <div className="flex w-full items-center justify-center min-h-px min-w-px pt-[80px] relative z-10">
          <div className="flex flex-col gap-[160px] items-start relative shrink-0 w-[800px]">
            
            {/* Header Section */}
            <div className="flex flex-col gap-[16px] w-full">
              <h1 className="font-instrument text-[#161618] text-[64px] leading-[1.1] m-0">
                Selected Work
              </h1>
              <p className="font-inter text-[#333334] text-[18px] m-0">
                Not just visuals but how I think, explore, and design.
              </p>
            </div>

            {/* Section 1: Some more Stuff */}
            <div className="flex flex-col gap-[64px] w-full">
              {/* Works List */}
              <div className="flex flex-col gap-[80px] w-full">
                
                {/* Item 0: GoodSpace — Case Study Card */}
                <Link to="/work/identity" className="block w-full group">
                  <div className="flex flex-col gap-[16px] w-full">
                    {/* Cover Image */}
                    <div className="w-full rounded-[16px] overflow-hidden bg-[#0f1b3d] aspect-[1000/562] relative">
                      <img
                        src={sample1}
                        alt="GoodSpace AI"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                    {/* Meta + Title + Description */}
                    <div className="flex flex-col gap-[8px]">
                      <span className="font-inter text-[#8c8c8c] text-[14px]">2024 | System Design</span>
                      <h3 className="font-instrument text-[#2f5bff] text-[28px] leading-tight m-0 group-hover:opacity-80 transition-opacity">
                        GoodSpace – Product Ecosystem &amp; Design System
                      </h3>
                      <p className="font-inter text-[#333334] text-[16px] leading-[1.6] m-0 max-w-[600px]">
                        Built a unified experience across app and web for an AI-powered hiring platform. Focused on creating structure, consistency, and a design system that scales as the product grows.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Item 2: AI Tool Landing Page */}
                <div className="flex flex-col gap-[24px] w-full">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-inter font-medium text-[#161618] text-[20px] m-0">
                      AI Tool Landing Page
                    </h3>
                    <p className="font-inter text-[#6B7280] text-[16px] m-0">
                      Exploring how to present complex AI tools in a simple, approachable way.
                    </p>
                  </div>
                  {/* Horizontal Auto Scroll Gallery */}
                  <div className="w-full overflow-hidden relative">
                    <div className="flex gap-[24px] w-max animate-scroll pointer-events-auto" style={{ animationDuration: '40s' }}>
                      {[...Array(8)].map((_, i) => (
                        <img key={i} src={sample1} alt="Desktop Screen" className="w-[560px] h-[360px] rounded-[24px] object-cover shrink-0 cursor-pointer" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Item 3: Oreo Redesign */}
                <div className="flex flex-col gap-[24px] w-full">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-inter font-medium text-[#161618] text-[20px] m-0">
                      Oreo Redesign
                    </h3>
                    <p className="font-inter text-[#6B7280] text-[16px] m-0">
                      A fun branding exploration playing with typography and layering.
                    </p>
                  </div>
                  {/* Horizontal Auto Scroll Gallery */}
                  <div className="w-full overflow-hidden relative">
                    <div className="flex gap-[24px] w-max animate-scroll pointer-events-auto" style={{ animationDuration: '25s' }}>
                      {[...Array(10)].map((_, i) => (
                        <img key={i} src={sample2} alt="Square Design" className="w-[360px] h-[360px] rounded-[24px] object-cover shrink-0 cursor-pointer" />
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Section 2: Exploring AI (Reused from Home) */}
            <div className="w-full">
              <Experiments />
            </div>

            {/* Global Footer */}
            <Footer />
          </div>
        </div>

        {/* Background Devnagari Text SVG across the entire window */}
        <div className="absolute bottom-0 left-[50%] w-[100vw] -translate-x-[50%] flex justify-center pointer-events-none mix-blend-multiply opacity-[0.4] z-0 overflow-hidden h-[280px] items-end">
          <img src={footerSvg} alt="Footer Decoration" className="w-full h-auto object-cover" />
        </div>
      </div>
    </>
  );
};

export default Work;
