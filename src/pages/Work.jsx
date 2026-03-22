import React from 'react';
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
                
                {/* Item 1: Green Genie */}
                <div className="flex flex-col gap-[24px] w-full">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-inter font-medium text-[#161618] text-[20px] m-0">
                      Green Genie — Onboarding Flow
                    </h3>
                    <p className="font-inter text-[#6B7280] text-[16px] m-0">
                      Designing a smooth first-time experience for a food delivery app.
                    </p>
                  </div>
                  {/* Horizontal Auto Scroll Gallery */}
                  <div className="w-full overflow-hidden relative">
                    <div className="flex gap-[24px] w-max animate-scroll pointer-events-auto" style={{ animationDuration: '30s' }}>
                      {[...Array(10)].map((_, i) => (
                        <img key={i} src={sample} alt="Mobile Screen" className="w-[240px] h-[520px] rounded-[24px] object-cover shrink-0 cursor-pointer" />
                      ))}
                    </div>
                  </div>
                </div>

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
