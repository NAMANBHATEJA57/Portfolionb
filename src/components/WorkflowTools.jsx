import React from 'react';
import { FiFigma, FiFileText, FiLayout, FiMessageSquare } from 'react-icons/fi';

const WorkflowTools = () => {
  const tools = [
    { name: 'Figma', icon: <FiFigma size={24} />, bg: 'rgba(232,180,188,0.3)' },
    { name: 'Notion', icon: <FiFileText size={24} />, bg: 'rgba(179,200,160,0.3)' },
    { name: 'Framer', icon: <FiLayout size={24} />, bg: 'rgba(0,0,0,0.1)' },
    { name: 'Teams', icon: <FiMessageSquare size={24} />, bg: 'rgba(164,188,224,0.3)' },
  ];

  return (
    <div className="flex flex-col gap-[24px] items-start relative w-full font-inter">
      {/* Header */}
      <div className="border-b-[0.8px] border-dashed border-blue-opacity-20 flex flex-col gap-[16px] pb-[16px] w-full">
        <h2 className="font-instrument text-[40px] text-blue-500-base leading-none">My workflow essentials</h2>
        <p className="text-[#333334] text-[18px]">A few tools I keep going back to — to think, design, and ship</p>
      </div>

      {/* Tools Grid */}
      <div className="flex flex-wrap gap-[16px] items-start content-start relative w-full">
        {tools.map((tool, index) => (
          <div key={index} className="border border-solid border-[rgba(164,120,100,0.1)] flex flex-col gap-[16px] items-center justify-center p-[14px] rounded-[12px] w-[120px]" style={{ backgroundColor: tool.bg }}>
            <div className="bg-white rounded-[8px] size-[46px] flex items-center justify-center text-neutral-900 shadow-sm border border-neutral-opacity-6">
              {tool.icon}
            </div>
            <p className="font-medium text-[18px] text-[#333334]">{tool.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkflowTools;
