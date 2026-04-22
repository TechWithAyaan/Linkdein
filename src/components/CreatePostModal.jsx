import React, { useState } from 'react';
import Modal from './Modal';
import { ImageIcon, CalendarIcon, NewspaperIcon } from 'lucide-react';

const CreatePostModal = ({
  isOpen,
  onClose,
  onCreatePost,
  userImage
}) => {
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onCreatePost({
      author: 'You',
      headline: 'Member',
      time: 'Just now',
      connection: 'You',
      avatarUrl: userImage,
      content: content,
      imageUrl: imageUrl || null
    });
    setContent('');
    setImageUrl('');
    onClose();
  };

  return <Modal isOpen={isOpen} onClose={onClose}>
    <div className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <img src={userImage} alt="Your profile" className="w-12 h-12 rounded-full" />
        <div>
          <h4 className="font-semibold">You</h4>
          <button className="text-xs text-[rgba(0,0,0,0.6)] border border-[rgba(0,0,0,0.15)] px-3 py-1 rounded-full">
            🌍 Public
          </button>
        </div>
      </div>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="What do you want to talk about?" className="w-full min-h-[120px] resize-none border-none outline-none mb-4 placeholder:text-[rgba(0,0,0,0.6)]" autoFocus />
      <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Add an image URL (optional)" className="w-full px-3 py-2 border border-[rgba(0,0,0,0.15)] rounded-lg mb-4" />
      <div className="flex items-center justify-between border-t border-[rgba(0,0,0,0.15)] pt-4">
        <div className="flex gap-2">
          <button className="p-2 text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] rounded-full transition-colors">
            <ImageIcon className="w-5 h-5" />
          </button>
          <button className="p-2 text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] rounded-full transition-colors">
            <CalendarIcon className="w-5 h-5" />
          </button>
          <button className="p-2 text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] rounded-full transition-colors">
            <NewspaperIcon className="w-5 h-5" />
          </button>
        </div>
        <button onClick={handleSubmit} disabled={!content.trim()} className={`px-4 py-1 rounded-full font-semibold ${content.trim() ? 'bg-[#0a66c2] text-white hover:bg-[#004182]' : 'bg-[rgba(0,0,0,0.08)] text-[rgba(0,0,0,0.3)]'} transition-colors`}>
          Post
        </button>
      </div>
    </div>
  </Modal>;
};

export default CreatePostModal;