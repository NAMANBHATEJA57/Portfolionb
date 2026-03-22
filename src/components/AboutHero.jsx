import React from 'react';
import aboutMeImage from '../assets/About me.png';

const AboutHero = () => {
  return (
    <div className="flex flex-col gap-[32px] items-start relative shrink-0 w-full font-inter">
      {/* Top Header & Polaroid Frame */}
      <div className="flex flex-col gap-[32px] items-start relative shrink-0 w-full">
        {/* Header Text */}
        <h1 className="font-instrument text-[#161618] text-[64px] leading-[1.1] m-0 pr-[4px]">
          Not just pixels 👀
        </h1>

        {/* Large Polaroid Frame around Image */}
        <div
          className="flex flex-col h-[524px] items-start pb-[40px] pl-[12px] pr-[13px] pt-[12px] relative shrink-0 w-full"
          style={{
            backgroundImage: "linear-gradient(154.392deg, rgb(255, 255, 255) 0%, rgb(233, 233, 233) 100%)",
            boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25), 0px 4px 4px 0px rgba(0,0,0,0.25)"
          }}
        >
          {/* Inner Image Mask */}
          <div className="w-full h-full overflow-hidden relative shrink-0 z-10 shadow-[inner_0px_0px_12px_rgba(0,0,0,0.1)]">
            <img
              src={aboutMeImage}
              alt="Naman Profile"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Introduction Paragraphs */}
      <div className="flex flex-col items-start relative shrink-0 w-full mt-[16px]">
        <div className="flex flex-col gap-[20px] items-start justify-center relative shrink-0 w-full">
          {/* Blue Serif Subtitle */}
          <h2 className="font-instrument text-[40px] text-blue-500-base leading-[42px] m-0">
            Hey, welcome to my digital abode. Nice to meet you!
          </h2>

          {/* Body Text Blocks */}
          <div className="flex flex-col font-inter text-[#333334] text-[18px] leading-[29.3px] shrink-0 w-[full] max-w-[760px]">
            <p className="m-0 mb-[29px]">
              Hey, I’m Naman — a product designer based in Delhi.
              <br />
              I enjoy turning complex ideas into simple, thoughtful experiences, especially where AI meets real user problems.
            </p>
            <p className="m-0">
              Over the last couple of years, I’ve worked on products across hiring, education, and consumer spaces — always trying to make things a little easier (and nicer) for the people using them.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
