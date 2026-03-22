import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiCamera } from 'react-icons/fi';
import { FaFigma } from 'react-icons/fa';
import logoImg from '../assets/Logo.svg';

const SidebarNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', icon: FiHome, path: '/' },
    { id: 'work', label: 'Selected Work', icon: FaFigma, path: '/work' },
    { id: 'about', label: 'About me', icon: FiCamera, path: '/about' },
  ];

  const getIsActive = (item) => {
    if (item.path === '/') return location.pathname === '/' && !location.hash;
    if (item.path.startsWith('/#')) return location.pathname === '/' && location.hash === item.path.substring(1);
    return location.pathname === item.path;
  };

  return (
    <div className="hidden lg:flex flex-col items-start justify-start fixed top-[80px] left-[20px] 2xl:left-[40px] z-[100] h-fit transition-all duration-300">
      <div
        className="relative flex flex-col justify-start pt-[24px] pb-[24px] pl-[18px] w-max max-w-[216px]"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        {/* The White Pill Background layer */}
        <div
          className="absolute top-0 left-0 rounded-[24px] z-0 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ height: isOpen ? '424px' : '96px', width: '84px' }}
        />

        {/* Top Logo (Toggle Button) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-10 flex items-center justify-center w-[48px] h-[48px] shrink-0 hover:opacity-90 transition-opacity cursor-pointer outline-none"
        >
          <img src={logoImg} alt="Navbar Logo" className="w-[48px] h-[48px]" />
        </button>

        {/* Nav Links */}
        <div
          className={`relative z-10 flex flex-col items-start justify-start w-max overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] mt-[48px] ${isOpen ? 'opacity-100 max-h-[350px]' : 'opacity-0 max-h-0 pointer-events-none'
            }`}
        >
          <div className="flex flex-col gap-[48px] items-start w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = getIsActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className="group flex items-center h-[48px] cursor-pointer transition-colors gap-[32px] pr-[20px] outline-none"
                >
                  {/* Icon */}
                  <div className={`flex items-center justify-center w-[48px] h-[48px] shrink-0 transition-colors duration-300 ${isActive ? 'text-blue-500-base' : 'text-[#888888] group-hover:text-blue-500-base'
                    }`}>
                    <Icon size={26} strokeWidth={isActive ? 2.5 : 2} className="transition-colors duration-300" />
                  </div>

                  {/* Label */}
                  <div
                    className={`whitespace-nowrap font-inter font-medium text-[16.5px] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'text-blue-500-base' : 'text-[#888888] group-hover:text-blue-500-base'
                      }`}
                    style={{
                      opacity: (isExpanded && isOpen) ? 1 : 0,
                      transform: (isExpanded && isOpen) ? 'translateX(0)' : 'translateX(-8px)',
                      pointerEvents: (isExpanded && isOpen) ? 'auto' : 'none'
                    }}
                  >
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarNav;
