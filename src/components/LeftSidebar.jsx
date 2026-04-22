import React from 'react';
import {
  BookmarkIcon,
  UsersIcon,
  NewspaperIcon,
  CalendarIcon
} from 'lucide-react';

const LeftSidebar = () => {
  return (
    <aside className="hidden lg:block">
      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] overflow-hidden mb-5">
        <div className="profile-summary text-center pb-4 relative border-b border-[rgba(0,0,0,0.15)]">
          <div
            className="h-14 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://cdn.magicpatterns.com/uploads/rXtxqZteaCbe6bbRQ3zxPd/ayaan_banner.png)'
            }}>
          </div>
          <img
            src="/ayaan_profile_pic.jpg"
            alt="Ayaan Faheem"
            className="w-[72px] h-[72px] rounded-full border-2 border-white mx-auto -mt-9 mb-3 object-cover" />
          <h3 className="text-base font-medium mb-1">Ayaan Faheem</h3>
          <p className="text-xs text-[rgba(0,0,0,0.6)]">Senior Web Developer</p>
          <p className="text-xs text-[rgba(0,0,0,0.6)]">at Google</p>
        </div>
        <div className="stats py-3 border-b border-[rgba(0,0,0,0.15)]">
          <div className="stats-item flex justify-between px-3 py-1 hover:bg-[rgba(0,0,0,0.08)] cursor-pointer">
            <span className="text-sm">Profile views</span>
            <span className="text-sm text-blue-600 font-semibold">1,234</span>
          </div>
          <div className="stats-item flex justify-between px-3 py-1 hover:bg-[rgba(0,0,0,0.08)] cursor-pointer">
            <span className="text-sm">Post reach</span>
            <span className="text-sm text-blue-600 font-semibold">12,345</span>
          </div>
        </div>
        <div className="sidebar-links">
          <ul>
            <li>
              <a
                href="#"
                className="flex items-center px-3 py-1 text-xs font-semibold text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] hover:text-[rgba(0,0,0,0.9)]">
                <BookmarkIcon className="w-4 h-4 mr-1.5 text-[rgba(0,0,0,0.6)]" />
                Saved
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center px-3 py-1 text-xs font-semibold text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] hover:text-[rgba(0,0,0,0.9)]">
                <UsersIcon className="w-4 h-4 mr-1.5 text-[rgba(0,0,0,0.6)]" />
                Communities
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center px-3 py-1 text-xs font-semibold text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] hover:text-[rgba(0,0,0,0.9)]">
                <NewspaperIcon className="w-4 h-4 mr-1.5 text-[rgba(0,0,0,0.6)]" />
                Discover
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center px-3 py-1 text-xs font-semibold text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] hover:text-[rgba(0,0,0,0.9)]">
                <CalendarIcon className="w-4 h-4 mr-1.5 text-[rgba(0,0,0,0.6)]" />
                Events
              </a>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default LeftSidebar;