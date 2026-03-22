import React from 'react';
import { FiFileText, FiInstagram, FiLinkedin, FiFigma } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import heroVideo from '../assets/Hero.mp4';

const Hero = () => {
  return (
    <div className="flex flex-col gap-[32px] items-start w-full font-inter">
      {/* Top Section: Image and Text Side-by-Side */}
      <div className="flex gap-[40px] items-start w-full">
        {/* Profile Image (Polaroid Frame) */}
        <div className="shrink-0">
          <div
            className="flex flex-col w-[298px] h-[347px] items-start pb-[61px] px-[12px] pt-[12px] relative bg-white"
            style={{
              backgroundImage: "linear-gradient(154.392deg, #ffffff 0%, #e9e9e9 100%)",
              boxShadow: "0px 8px 24px rgba(0,0,0,0.12), 0px 2px 6px rgba(0,0,0,0.04)"
            }}
          >
            {/* Inner Video Wrapper */}
            <div className="w-full h-full overflow-hidden relative shrink-0 z-10 shadow-[inset_0px_0px_4px_rgba(0,0,0,0.1)] bg-[#D9D9D9]">
              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col items-start mt-[28px]">
          <p className="font-square text-[40px] text-blue-500-base leading-[0.8] ml-[4px]">Namaste ji</p>
          <h1 className="font-instrument text-[64px] text-[#161618] leading-[1.05] tracking-tight mt-[12px]">
            Welcome to <span className="italic text-blue-500-base">Naman's</span><br />Internet corners
          </h1>
          <p className="text-[#333334] text-[20px] leading-[1.5] mt-[24px] max-w-[480px]">
            I’m a product designer who enjoys turning messy ideas into simple, thoughtful experiences, especially where AI meets real user problems
          </p>
        </div>
      </div>

      {/* Bottom Section: Contact Links Row */}
      <div className="flex gap-[16px] items-center w-full mt-[16px]">
        {/* Resume Button */}
        <a href="#resume" className="bg-blue-500-base flex gap-[8px] items-center px-[28px] py-[14px] rounded-[12px] text-white hover:opacity-90 transition-opacity">
          <FiFileText size={20} />
          <span className="font-semibold text-[16px]">Resume</span>
        </a>

        {/* Social Icons */}
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[14px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
          <FiInstagram size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[14px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
          <FiLinkedin size={20} />
        </a>
        <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[14px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
          <FaWhatsapp size={20} />
        </a>
        <a href="https://figma.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[14px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
          <FiFigma size={20} />
        </a>
      </div>
    </div>
  );
};

export default Hero;
