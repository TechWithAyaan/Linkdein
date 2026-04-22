import React from 'react';
import {
  HomeIcon,
  UsersIcon,
  BriefcaseIcon,
  MessageSquareIcon,
  BellIcon,
  SearchIcon,
  LayoutGridIcon
} from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-[rgba(0,0,0,0.15)] z-50 h-[52px] flex justify-center px-5 shadow-sm">
      <div className="w-full max-w-[1128px] flex items-center">
        <a
          href="#"
          className="text-blue-600 font-bold text-xl"
          aria-label="MAF Convertify">
          MAF Convertify
        </a>
        <div className="ml-2 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[rgba(0,0,0,0.6)]" />
          <input
            type="text"
            placeholder="Search"
            className="bg-[#eef3f8] border-none rounded py-2 pl-10 pr-3 w-[280px] text-sm" />
        </div>
        <nav className="ml-auto h-full">
          <ul className="flex h-full">
            <NavItem icon={<HomeIcon />} text="Home" active />
            <NavItem icon={<UsersIcon />} text="Network" />
            <NavItem icon={<BriefcaseIcon />} text="Jobs" />
            <NavItem icon={<MessageSquareIcon />} text="Messages" />
            <NavItem icon={<BellIcon />} text="Notifications" />
            <NavItem
              icon={
                <img
                  src="/ayaan_profile_pic.jpg"
                  alt="My profile"
                  className="w-6 h-6 rounded-full object-cover" />
              }
              text="Me ▼" />
          </ul>
        </nav>
        <div className="flex items-center h-full ml-5 pl-5 border-l border-[rgba(0,0,0,0.15)]">
          <NavItem icon={<LayoutGridIcon />} text="More ▼" compact />
        </div>
      </div>
    </header>
  );
};

const NavItem = ({ icon, text, active, compact }) => {
  return (
    <ul>
      <a
        href="#"
        className={`flex flex-col items-center justify-center px-2 ${compact ? 'min-w-[60px]' : 'min-w-[80px]'} text-[rgba(0,0,0,0.6)] h-full text-center ${active ? 'text-[rgba(0,0,0,0.9)] border-b-2 border-[rgba(0,0,0,0.9)]' : 'border-b-2 border-transparent hover:text-[rgba(0,0,0,0.9)]'}`}>
        <div className="mb-0.5">{icon}</div>
        <span className="text-[11px] leading-tight truncate max-w-full">
          {text}
        </span>
      </a>
    </ul>
  );
};

export default Header;