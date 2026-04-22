import React from 'react';
import { CheckIcon, CheckCheckIcon } from 'lucide-react';

const MessageStatus = ({ status }) => {
  switch (status) {
    case 'sent':
      return <CheckIcon className="w-3 h-3" />;
    case 'delivered':
      return <CheckCheckIcon className="w-3 h-3" />;
    case 'read':
      return <CheckCheckIcon className="w-3 h-3 text-blue-600" />;
    default:
      return null;
  }
};

const MessageHistory = ({
  conversation,
  currentUserId
}) => {
  return (
    <div className="flex flex-col space-y-3">
      {conversation.messages.map((message) => {
        const isOwnMessage = message.senderId === currentUserId;
        return (
          <div
            key={message.id}
            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`flex flex-col max-w-[80%] ${isOwnMessage ? 'items-end' : 'items-start'}`}>
              <div
                className={`px-3 py-2 rounded-lg ${isOwnMessage ? 'bg-blue-600 text-white' : 'bg-[rgba(0,0,0,0.05)]'}`}>
                <p className="text-sm">{message.content}</p>
              </div>
              <div className="flex items-center mt-1 space-x-1">
                <span className="text-xs text-[rgba(0,0,0,0.4)]">
                  {message.timestamp}
                </span>
                {isOwnMessage && <MessageStatus status={message.status} />}
                {message.reactions && message.reactions.length > 0 &&
                  <div className="bg-white rounded-full px-1 py-0.5 text-xs shadow-sm border border-[rgba(0,0,0,0.1)]">
                    {message.reactions.join(' ')}
                  </div>
                }
              </div>
            </div>
          </div>
        );
      })}
      {conversation.isTyping &&
        <div className="flex items-center space-x-2">
          <div
            className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.3)] animate-bounce"
            style={{
              animationDelay: '0ms'
            }} />
          <div
            className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.3)] animate-bounce"
            style={{
              animationDelay: '200ms'
            }} />
          <div
            className="w-2 h-2 rounded-full bg-[rgba(0,0,0,0.3)] animate-bounce"
            style={{
              animationDelay: '400ms'
            }} />
        </div>
      }
    </div>
  );
};

export default MessageHistory;