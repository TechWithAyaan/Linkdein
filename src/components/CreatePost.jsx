import React from 'react';
import { ImageIcon, CalendarIcon, NewspaperIcon } from 'lucide-react';

const CreatePost = ({ onOpenModal }) => {
  return (
    <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] overflow-hidden mb-4 transition-shadow hover:shadow-sm">
      <div className="p-4">
        <div className="create-post-input flex items-center">
          <img
            src="/ayaan_profile_pic.jpg"
            alt="Ayaan Faheem"
            className="w-12 h-12 rounded-full mr-3 object-cover" />
          <input
            type="text"
            placeholder="Start a post"
            className="flex-grow text-left py-3.5 px-4 border border-[rgba(0,0,0,0.15)] rounded-3xl text-[rgba(0,0,0,0.6)] font-medium cursor-pointer bg-transparent hover:bg-[rgba(0,0,0,0.08)] transition-colors focus:outline-none focus:bg-[rgba(0,0,0,0.05)]"
          />
        </div>
        <div className="create-post-actions flex justify-around mt-3 -mx-2">
          {[
            {
              icon: <ImageIcon className="text-[#378fe9]" />,
              label: 'Media'
            },
            {
              icon: <CalendarIcon className="text-[#c37d16]" />,
              label: 'Event'
            },
            {
              icon: <NewspaperIcon className="text-[#e06847]" />,
              label: 'Write article'
            }
          ].map(({ icon, label }) =>
            <button
              key={label}
              onClick={() => {}}
              className="flex-1 text-[rgba(0,0,0,0.6)] font-medium py-3 px-2 rounded-lg flex items-center justify-center hover:bg-[rgba(0,0,0,0.08)] transition-colors mx-2">
              <span className="w-5 h-5 mr-2">{icon}</span>
              {label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;