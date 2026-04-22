import React from 'react';
import { ChevronDownIcon, InfoIcon, PlusIcon } from 'lucide-react';

const suggestedConnections = [
  {
    name: 'Sarah Ahmed',
    headline: 'Product Manager at Google',
    avatar: 'https://picsum.photos/48/48?random=s1'
  },
  {
    name: 'Ali Hassan',
    headline: 'Full Stack Developer at Meta',
    avatar: 'https://picsum.photos/48/48?random=s2'
  },
  {
    name: 'Zara Khan',
    headline: 'UX Designer at Microsoft',
    avatar: 'https://picsum.photos/48/48?random=s3'
  }
];

const newsItems = [
  {
    title: 'Tech industry sees major shifts',
    time: '50m ago',
    readers: '137,863'
  },
  {
    title: 'Global markets reach new heights',
    time: '28m ago',
    readers: '4,262'
  },
  {
    title: 'New startup funding records set',
    time: '42m ago',
    readers: '2,872'
  },
  {
    title: 'Streaming services announce merger',
    time: '20m ago',
    readers: '2,711'
  },
  {
    title: 'Electric vehicle sales surge',
    time: '31m ago',
    readers: '504'
  }
];

const footerLinks = [
  ['About', 'Accessibility', 'Help Center'],
  ['Privacy & Terms', 'Ad Choices', 'Advertising'],
  ['Business Services', 'Get the LinkedIn app'],
  ['More']
];

export function RightSidebar() {
  return (
    <aside className="hidden lg:block space-y-2">
      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] p-3">
        <h3 className="text-[16px] font-semibold mb-1 px-1">
          Add to your feed
        </h3>
        <div className="space-y-3 mt-3">
          {suggestedConnections.map((person, index) =>
            <div key={index} className="flex items-start px-1 group">
              <img
                src={person.avatar}
                alt={person.name}
                className="w-12 h-12 rounded-full flex-shrink-0" />
              <div className="ml-2 flex-grow min-w-0">
                <h4 className="text-[14px] font-semibold leading-tight group-hover:text-[#0a66c2] cursor-pointer truncate">
                  {person.name}
                </h4>
                <p className="text-[12px] text-[rgba(0,0,0,0.6)] leading-snug mt-0.5 line-clamp-2">
                  {person.headline}
                </p>
                <button className="mt-1.5 flex items-center gap-1 text-[rgba(0,0,0,0.6)] font-semibold text-[14px] border border-[rgba(0,0,0,0.6)] rounded-full px-4 py-1 hover:bg-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.9)] hover:text-[rgba(0,0,0,0.9)] transition-colors">
                  <PlusIcon className="w-4 h-4" />
                  Follow
                </button>
              </div>
            </div>
          )}
        </div>
        <button className="font-semibold text-[rgba(0,0,0,0.6)] text-[14px] px-1 py-1 rounded inline-flex items-center hover:bg-[rgba(0,0,0,0.08)] transition-colors mt-2">
          View all recommendations
          <ChevronDownIcon className="w-4 h-4 ml-1" />
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] p-3">
        <h3 className="text-[16px] font-semibold mb-1 px-1 flex justify-between items-center">
          <span>LinkedIn News</span>
          <InfoIcon className="w-4 h-4 text-[rgba(0,0,0,0.6)]" />
        </h3>
        <ul className="mt-2 space-y-1">
          {newsItems.map((news, index) =>
            <li
              key={index}
              className="px-1 py-1.5 hover:bg-[rgba(0,0,0,0.08)] transition-colors rounded cursor-pointer">
              <div className="flex items-start">
                <span className="text-[8px] mt-1.5 mr-2 text-[rgba(0,0,0,0.9)]">
                  ●
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold leading-tight">
                    {news.title}
                  </h4>
                  <p className="text-[12px] text-[rgba(0,0,0,0.6)] mt-0.5">
                    {news.time} • {news.readers} readers
                  </p>
                </div>
              </div>
            </li>
          )}
        </ul>
        <button className="font-semibold text-[rgba(0,0,0,0.6)] text-[14px] px-1 py-1 rounded inline-flex items-center hover:bg-[rgba(0,0,0,0.08)] transition-colors mt-1">
          Show more
          <ChevronDownIcon className="w-4 h-4 ml-1" />
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] p-3 text-center">
        <p className="text-[10px] text-[rgba(0,0,0,0.4)] mb-2">Ad</p>
        <p className="text-[14px] font-semibold text-[rgba(0,0,0,0.9)]">
          Grow your career with Premium
        </p>
        <p className="text-[12px] text-[rgba(0,0,0,0.6)] mt-1">
          See who's viewed your profile and get AI-powered insights
        </p>
        <button className="mt-3 bg-[#0a66c2] text-white text-[14px] font-semibold rounded-full px-5 py-2 hover:bg-[#004182] transition-colors">
          Try for free
        </button>
      </div>

      <div className="px-2 py-3">
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
          {footerLinks.flat().map((link) =>
            <a
              key={link}
              href="#"
              className="text-[11px] text-[rgba(0,0,0,0.6)] hover:text-[#0a66c2] hover:underline">
              {link}
            </a>
          )}
        </div>
        <div className="flex items-center justify-center mt-3">
          <span className="text-[11px] font-bold text-[rgba(0,0,0,0.6)]">
            LinkedIn Corporation © 2025
          </span>
        </div>
      </div>
    </aside>
  );
}

export default RightSidebar;