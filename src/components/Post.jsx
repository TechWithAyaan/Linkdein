import React from 'react';
import {
  MoreHorizontalIcon,
  ThumbsUpIcon,
  MessageSquareIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon
} from 'lucide-react';

const Post = ({ post }) => {
  return (
    <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.15)] overflow-hidden mb-4">
      <div className="post-header px-4 pt-3 pb-1 flex items-start">
        <img
          src={post.avatarUrl}
          alt={post.author}
          className="w-12 h-12 rounded-full mr-3" />
        <div className="post-author-info flex-grow">
          <h4 className="text-[14px] font-semibold leading-tight">
            {post.author}{' '}
            {post.connection &&
              <span className="text-[13px] text-[rgba(0,0,0,0.6)] font-normal">
                • {post.connection}
              </span>
            }
          </h4>
          <p className="text-[12px] text-[rgba(0,0,0,0.6)] leading-snug mt-0.5">
            {post.headline}
          </p>
          <p className="text-[12px] text-[rgba(0,0,0,0.6)] leading-snug mt-0.5">
            {post.time} • <span title="Public">🌍</span>
          </p>
        </div>
        {post.connection !== 'Following' && post.connection !== '1st' &&
          <span className="ml-auto font-semibold px-3 py-1 rounded-full text-[#0a66c2] flex items-center gap-1">
            <UserPlusIcon className="w-4 h-4" /> Connect
          </span>
        }
        <span className="text-[rgba(0,0,0,0.6)] p-1.5 ml-2">
          <MoreHorizontalIcon className="w-5 h-5" />
        </span>
      </div>
      <div className="post-content px-4 py-2">
        <p className="text-[14px] leading-relaxed mt-0 mb-2 whitespace-pre-wrap">
          {post.content}
        </p>
        {post.imageUrl &&
          <img
            src={post.imageUrl}
            alt="Post image"
            className="block w-full border border-[rgba(0,0,0,0.15)] rounded-lg mt-3" />
        }
      </div>
      <div className="post-stats flex justify-between px-4 py-2 text-[12px] text-[rgba(0,0,0,0.6)] border-b border-[rgba(0,0,0,0.15)]">
        <span className="flex items-center">
          <ThumbsUpIcon
            className="w-4 h-4 mr-1 text-[#378fe9]"
            fill="#378fe9" />
          {post.likes}
        </span>
        <span>
          {post.comments} comments • {post.reposts} reposts
        </span>
      </div>
      <div className="post-actions flex justify-around px-2 py-1">
        {['Like', 'Comment', 'Repost', 'Send'].map((action, index) =>
          <div
            key={action}
            className="font-semibold py-3 px-2 rounded-lg flex items-center flex-grow justify-center text-[rgba(0,0,0,0.6)] mx-1">
            {index === 0 && <ThumbsUpIcon className="w-5 h-5 mr-2" />}
            {index === 1 && <MessageSquareIcon className="w-5 h-5 mr-2" />}
            {index === 2 && <RepeatIcon className="w-5 h-5 mr-2" />}
            {index === 3 && <SendIcon className="w-5 h-5 mr-2" />}
            {action}
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;