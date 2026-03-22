import React from 'react';
import { FiBriefcase } from 'react-icons/fi';

const CareerSnapshot = () => {
  const experiences = [
    {
      company: 'Goodspace',
      url: 'goodspace.com',
      role: 'Product Designer',
      type: 'AI Tech Startup | Full time',
      date: 'Aug 2023 - Dec 2024',
      bullets: [
        'Spent most of my time improving how hiring actually works... talking to users, spotting where things break, and gradually making the experience smoother for both recruiters and candidates.',
        'Worked closely with different teams to rethink key flows, making them simpler, faster, and less frustrating to use.',
        'Also helped build a design system so the product could scale without losing consistency or clarity.'
      ]
    },
    {
      company: 'Kloudrac',
      url: 'kloudrac.com',
      role: 'Product Designer',
      type: 'Service Based | Internship',
      date: 'Apr 2023 – July 2023',
      bullets: [
        'Worked on dashboards and internal tools that people relied on daily, which meant keeping things clear, fast, and easy to navigate.',
        'Collaborated with stakeholders to understand what really mattered and translated that into simple, usable interfaces.',
        'Explored different flows and layouts to make complex systems feel a lot more manageable.'
      ]
    },
    {
      company: 'BVICAM',
      url: 'bvicam.in',
      role: 'Product Designer',
      type: 'Service Based | Internship',
      date: 'Aug 2022 - Dec 2022',
      bullets: [
        'Designed digital experiences for college events, focusing on making information easy to find and engaging enough for people to actually explore.',
        'Worked closely with stakeholders to bring structure and clarity to pages that were previously scattered or hard to navigate.'
      ]
    }
  ];

  return (
    <div className="flex flex-col gap-[24px] items-start relative w-full font-inter">
      {/* Header */}
      <div className="border-b-[0.8px] border-dashed border-blue-opacity-20 flex flex-col gap-[16px] pb-[16px] w-full">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-none">Career snapshot</h2>
        <p className="text-[#333334] text-[18px]">A quick look at where I’ve been and what I’ve been up to</p>
      </div>

      {/* Cards */}
      {experiences.map((exp, index) => (
        <div key={index} className="bg-white/60 border border-solid border-blue-opacity-10 flex flex-col gap-[22px] p-[24px] rounded-[12px] shadow-sm w-full backdrop-blur-sm">
          {/* Card Header */}
          <div className="flex gap-[22px] items-start w-full">
            <div className="bg-white border border-blue-200-verylight flex items-center justify-center p-[15px] rounded-[12px] size-[52px] text-blue-500-base">
              <FiBriefcase size={22} />
            </div>
            
            <div className="flex flex-[1_0_0] gap-[4px] items-end justify-between">
              <div className="flex flex-col gap-[4px]">
                <p className="text-[12px] text-neutral-500">{exp.type}</p>
                <div className="flex items-end gap-[8px]">
                  <h3 className="font-instrument text-[32px] text-neutral-900 leading-[30px]">{exp.company}</h3>
                  <a href={`https://${exp.url}`} target="_blank" rel="noreferrer" className="text-[16px] text-[#333334] italic underline leading-[21px] mb-[2px] hover:text-blue-500-base">
                    {exp.url}
                  </a>
                </div>
              </div>
              <p className="text-[18px] text-neutral-700 italic">{exp.date}</p>
            </div>
          </div>

          {/* Card Body */}
          <div className="bg-white border border-blue-200-verylight flex flex-col gap-[16px] p-[16px] rounded-[12px] w-full text-[#333334]">
            <h4 className="font-medium text-[18px]">{exp.role}</h4>
            <ul className="flex flex-col gap-[12px] ml-[24px] list-disc text-[16px] leading-[1.6]">
              {exp.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CareerSnapshot;
