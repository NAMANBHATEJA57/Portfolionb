import React from 'react';
import { FiFileText, FiInstagram, FiLinkedin, FiFigma } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="flex flex-col items-start w-full font-inter relative z-10 border-t-[1px] border-neutral-200 pt-[80px] pb-[0px] mt-[-80px] gap-[80px]" id="contact">
      {/* Top Row: Heading and Buttons */}
      <div className="flex items-center justify-between w-full">
        {/* Left Side: Heading */}
        <h2 className="font-instrument text-[44px] text-blue-500-base leading-none font-normal">Let’s Connect</h2>

        {/* Right Side: Contact Links */}
        <div className="flex gap-[16px] items-center">
          <a href="#resume" className="bg-blue-500-base flex gap-[8px] items-center px-[28px] py-[14px] rounded-[12px] text-white hover:opacity-90 transition-opacity">
            <FiFileText size={20} />
            <span className="font-semibold text-[16px]">Resume</span>
          </a>
          
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[16px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
            <FiInstagram size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[16px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
            <FiLinkedin size={20} />
          </a>
          <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[16px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
            <FaWhatsapp size={20} />
          </a>
          <a href="https://figma.com" target="_blank" rel="noreferrer" className="bg-[#F0F0F0] p-[16px] rounded-[12px] text-[#161618] hover:bg-[#E5E5E5] transition-colors flex items-center justify-center">
            <FiFigma size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Row: Copyright */}
      <p className="text-[14px] text-[#6B7280]">© 2026 Designed by NB & Developed by</p>
    </div>
  );
};

export default Footer;
