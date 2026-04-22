import React, { useEffect, useState } from 'react';
import CreatePost from './CreatePost';
import Post from './Post';
import { samplePosts } from '../utils/data';
import { ChevronDownIcon } from 'lucide-react';
import CreatePostModal from './CreatePostModal';

const Feed = () => {
  const [posts, setPosts] = useState(samplePosts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setPosts([...samplePosts].sort(() => Math.random() - 0.5));
  }, []);

  const handleCreatePost = (newPost) => {
    const fullPost = {
      ...newPost,
      likes: 0,
      comments: 0,
      reposts: 0
    };
    setPosts([fullPost, ...posts]);
  };

  return (
    <section className="feed">
      <CreatePost onOpenModal={() => setIsModalOpen(true)} />
      <div className="feed-sort flex items-center py-2 px-4 mb-2">
        <hr className="flex-grow border-t border-[rgba(0,0,0,0.15)]" />
        <span className="text-xs text-[rgba(0,0,0,0.6)] whitespace-nowrap ml-2">
          Sort by:{' '}
        </span>
        <button className="text-xs font-semibold text-[rgba(0,0,0,0.6)] ml-1 flex items-center">
          Top <ChevronDownIcon className="w-3 h-3 ml-0.5" />
        </button>
        <button className="ml-auto text-[#0a66c2] font-bold text-xs">
          ↑ New posts
        </button>
      </div>
      {posts.map((post, index) =>
        <Post key={index} post={post} />
      )}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreatePost={handleCreatePost}
        userImage="/ayaan_profile_pic.jpg" />
    </section>
  );
};

export default Feed;