import React from 'react';
import Hero from '../components/Hero';
import CareerSnapshot from '../components/CareerSnapshot';
import FeaturedWork from '../components/FeaturedWork';
import Experiments from '../components/Experiments';
import WorkflowTools from '../components/WorkflowTools';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import footerSvg from '../assets/Footer.svg';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-start relative w-full pb-[280px]">
      {/* Right Scrolling Content Area */}
      <div className="flex w-full items-center justify-center min-h-px min-w-px pt-[80px] relative z-10 w-full">
        <div className="flex flex-col gap-[160px] items-start relative shrink-0 w-[800px]">
          {/* Sections mapped accurately down the column */}
          <Hero />
          <CareerSnapshot />
          <FeaturedWork />
          <Experiments />
          <WorkflowTools />
          <ContactForm />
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

export default Home;
