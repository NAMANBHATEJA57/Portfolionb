import React from 'react';

const ContactForm = () => {
  return (
    <div className="flex flex-col gap-[24px] items-start relative w-full font-inter" id="contact">
      {/* Header */}
      <div className="border-b-[0.8px] border-dashed border-blue-opacity-20 flex flex-col gap-[16px] pb-[16px] w-full">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-none">Let’s Build Cool Stuff</h2>
        <p className="text-[#333334] text-[18px]">Got something interesting in mind?</p>
      </div>

      {/* Form Container */}
      <div className="flex flex-col gap-[16px] items-center justify-center relative w-full">
        <div className="flex gap-[16px] h-[260px] items-start relative w-full">
          {/* Inputs Column */}
          <div className="flex flex-[1_0_0] flex-col gap-[16px] items-start relative">
            <input type="text" placeholder="Your name" className="bg-white/60 border border-blue-600-shade h-[76px] px-[24px] rounded-[12px] w-full outline-none focus:ring-2 focus:ring-blue-500-base transition-shadow placeholder-neutral-500 font-medium text-[16px] text-neutral-900 shadow-sm" />
            <input type="text" placeholder="Company (optional)" className="bg-white/60 border border-blue-600-shade h-[76px] px-[24px] rounded-[12px] w-full outline-none focus:ring-2 focus:ring-blue-500-base transition-shadow placeholder-neutral-500 font-medium text-[16px] text-neutral-900 shadow-sm" />
            <input type="text" placeholder="Email or Phone number" className="bg-white/60 border border-blue-600-shade h-[76px] px-[24px] rounded-[12px] w-full outline-none focus:ring-2 focus:ring-blue-500-base transition-shadow placeholder-neutral-500 font-medium text-[16px] text-neutral-900 shadow-sm" />
          </div>

          {/* Textarea Column */}
          <textarea placeholder="How can we collaborate?" className="bg-white/60 border border-blue-600-shade flex-[1_0_0] h-full p-[24px] rounded-[12px] resize-none outline-none focus:ring-2 focus:ring-blue-500-base transition-shadow placeholder-neutral-500 font-medium text-[16px] text-neutral-900 shadow-sm" />
        </div>

        {/* Submit Button */}
        <button className="bg-blue-500-base flex gap-[10px] h-[50px] items-center justify-center px-[18px] py-[12px] rounded-[13.5px] w-full text-white font-medium text-[16px] hover:opacity-90 transition-opacity">
          Let’s talk
        </button>
      </div>
    </div>
  );
};

export default ContactForm;
