import React from 'react';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import LifeFrames from '../components/LifeFrames';
import footerSvg from '../assets/Footer.svg';

const About = () => {
  return (
    <div className="flex flex-col items-center justify-start relative w-full pb-[280px]">
      {/* Right Scrolling Content Area */}
      <div className="flex w-full items-center justify-center min-h-px min-w-px pt-[80px] relative z-10 w-full">
        <div className="flex flex-col gap-[160px] items-start relative shrink-0 w-[800px]">
          {/* About Me Content Portions mapped exactly down the 800px column */}
          <AboutHero />
          <LifeFrames />
          <Footer />
        </div>
      </div>

      {/* Background Devnagari Text SVG across the entire window */}
      <div className="absolute bottom-0 left-[50%] w-[100vw] -translate-x-[50%] flex justify-center pointer-events-none mix-blend-multiply opacity-[0.4] z-0 overflow-hidden h-[280px] items-end">
        <img src={footerSvg} alt="Footer Decoration" className="w-full h-auto object-cover" />
      </div>
    </div>
  );
};

export default About;
