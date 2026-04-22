import React from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';

export function App() {
  return (
    <div className="bg-[#f4f2ee] min-h-screen">
      <Header />
      <div className="container mx-auto px-4 sm:px-5 pt-[60px] max-w-[1128px]">
        <div className="grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)_300px] gap-5">
          <LeftSidebar />
          <Feed />
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}