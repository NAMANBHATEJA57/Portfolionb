import React from 'react';
import thumbnailGoodspace from '../assets/thumbnail_Goodspace.png';

const projects = [
  {
    id: 1,
    year: '2026',
    category: 'Fintech | Internal Tool',
    title: 'Nomad Credit — Internal CRM Platform',
    description: 'Designed an internal CRM to help teams manage operations and make quicker decisions.\nFocused on simplifying workflows and making data easier to understand and act on.',
  },
  {
    id: 2,
    year: '2025',
    category: 'Fintech | User Experience',
    title: 'Nomad Credit — Student Dashboard',
    description: 'Designed an internal CRM to help teams manage operations and make quicker decisions.\nFocused on simplifying workflows and making data easier to understand and act on.',
  },
  {
    id: 3,
    year: '2025',
    category: 'Fintech | Growth Design',
    title: 'Nomad Credit — Website Optimization',
    description: 'Redesigned the website experience to make it clearer, more trustworthy, and easier to navigate. Focused on guiding students smoothly from discovery to application.',
  },
  {
    id: 4,
    year: '2024',
    category: 'AI | Interaction Design',
    title: 'GoodSpace — AI Interview Experience',
    description: 'A guided AI interview experience designed to feel less intimidating and more like a conversation. Focused on reducing candidate anxiety while helping recruiters get more meaningful responses.',
  },
  {
    id: 5,
    year: '2024',
    category: 'System Design',
    title: 'GoodSpace — Product Ecosystem & Design System',
    description: 'Built a unified experience across app and web for an AI-powered hiring platform.\nFocused on creating structure, consistency, and a design system that scales as the product grows.',
  },
  {
    id: 6,
    year: '2024',
    category: 'Personal Project',
    title: 'Veda Smriti — A Digital Spiritual Experience',
    description: 'A culturally rooted product exploring how traditional Vedic wisdom can live in a modern digital format. Focused on storytelling, calm interactions, and a more meaningful user experience.',
  }
];

const FeaturedWork = () => {
  return (
    <div className="flex flex-col gap-[24px] items-start relative w-full font-inter" id="work">
      {/* Header */}
      <div className="border-b-[0.8px] border-dashed border-blue-opacity-20 flex flex-col gap-[16px] pb-[16px] w-full">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-none">Selected work</h2>
        <p className="text-[#333334] text-[18px]">Some of the work I’ve poured a lot of thought (and coffee) into</p>
      </div>

      {/* Project Cards (Stacked Full Width) */}
      <div className="flex flex-col gap-[48px] w-full">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="flex flex-col gap-[24px] items-start pb-[40px] px-[12px] pt-[12px] relative shadow-[0_4px_12px_rgba(0,0,0,0.08)] shrink-0 w-full rounded-sm"
            style={{ backgroundImage: "linear-gradient(151deg, rgb(255, 255, 255) 0%, rgb(240, 240, 240) 100%)" }}
          >
            {/* Project Image */}
            <div className="aspect-[349/180] relative shrink-0 w-full overflow-hidden rounded-[4px] bg-neutral-200">
              <img 
                src={thumbnailGoodspace} 
                alt={project.title} 
                className="absolute inset-0 max-w-none object-cover size-full transition-transform duration-700 hover:scale-105" 
              />
            </div>

            {/* Project Details */}
            <div className="flex flex-col gap-[12px] items-start relative w-full px-[8px]">
              <div className="flex flex-col gap-[4px] items-start w-full">
                <p className="text-[14px] text-neutral-500">{project.year} | {project.category}</p>
                <h3 className="font-instrument text-[32px] text-blue-500-base leading-[30px]">{project.title}</h3>
              </div>
              <p className="text-[18px] text-neutral-900 leading-[24px] whitespace-pre-wrap">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedWork;
