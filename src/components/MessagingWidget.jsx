import React, { useState } from 'react';
import {
  MoreHorizontalIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  SearchIcon,
  EditIcon,
  Send
} from 'lucide-react';
import { sampleConversations, currentUser } from '../utils/messageData';
import MessageHistory from './MessageHistory';

const MessagingWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [conversations, setConversations] = useState(sampleConversations);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');

  const totalUnread = conversations.reduce(
    (sum, conv) => sum + conv.lastMessage.unreadCount,
    0
  );

  const filteredConversations = conversations.filter((conv) =>
    conv.contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const newMessageObj = {
      id: Date.now().toString(),
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      }),
      senderId: currentUser.id,
      status: 'sent'
    };

    const updatedConversation = {
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessageObj],
      lastMessage: {
        content: newMessage,
        timestamp: 'Just now',
        unreadCount: 0
      }
    };

    const updatedConversations = conversations.map((conv) =>
      conv.id === selectedConversation.id ? updatedConversation : conv
    );

    setConversations(updatedConversations);
    setSelectedConversation(updatedConversation);
    setNewMessage('');

    setTimeout(() => {
      const deliveredMessage = {
        ...newMessageObj,
        status: 'delivered'
      };
      const updatedWithDelivery = {
        ...updatedConversation,
        messages: updatedConversation.messages.map((msg) =>
          msg.id === newMessageObj.id ? deliveredMessage : msg
        )
      };
      setSelectedConversation(updatedWithDelivery);
    }, 1000);

    setTimeout(() => {
      const readMessage = {
        ...newMessageObj,
        status: 'read'
      };
      const updatedWithRead = {
        ...updatedConversation,
        messages: updatedConversation.messages.map((msg) =>
          msg.id === newMessageObj.id ? readMessage : msg
        )
      };
      setSelectedConversation(updatedWithRead);
    }, 2000);
  };

  return (
    <div className="fixed bottom-0 right-5 w-[280px] bg-white border border-[rgba(0,0,0,0.15)] border-b-0 rounded-t-lg shadow-md overflow-hidden z-10">
      <div
        className="messaging-header flex items-center p-2 font-semibold cursor-pointer hover:bg-[rgba(0,0,0,0.05)]"
        onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center flex-grow">
          <img
            src="https://picsum.photos/24/24?random=chatuser"
            alt="Messaging"
            className="w-6 h-6 rounded-full mr-2" />
          <span className="flex-grow">Messaging</span>
          {totalUnread > 0 &&
            <span className="bg-blue-600 text-white text-xs rounded-full px-1.5 py-0.5 ml-2">
              {totalUnread}
            </span>
          }
        </div>
        <div className="flex items-center">
          <button className="text-[rgba(0,0,0,0.6)] ml-2 p-1 rounded-full hover:bg-[rgba(0,0,0,0.08)]">
            <EditIcon className="w-4 h-4" />
          </button>
          <button className="text-[rgba(0,0,0,0.6)] ml-2 p-1 rounded-full hover:bg-[rgba(0,0,0,0.08)]">
            <MoreHorizontalIcon className="w-4 h-4" />
          </button>
          {isExpanded ?
            <ChevronDownIcon className="w-4 h-4 ml-2" /> :
            <ChevronUpIcon className="w-4 h-4 ml-2" />
          }
        </div>
      </div>
      {isExpanded &&
        <div className="max-h-[400px] flex flex-col">
          {!selectedConversation ?
            <>
              <div className="p-2 border-t border-[rgba(0,0,0,0.15)]">
                <div className="relative">
                  <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[rgba(0,0,0,0.6)]" />
                  <input
                    type="text"
                    placeholder="Search messages"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[rgba(0,0,0,0.05)] rounded-full py-1.5 pl-8 pr-3 text-sm focus:outline-none" />
                </div>
              </div>
              <div className="overflow-y-auto flex-grow">
                {filteredConversations.map((conversation, index) =>
                  <div
                    key={index}
                    onClick={() => setSelectedConversation(conversation)}
                    className="flex items-center p-2 hover:bg-[rgba(0,0,0,0.05)] cursor-pointer">
                    <div className="relative">
                      <img
                        src={conversation.contact.avatarUrl}
                        alt={conversation.contact.name}
                        className="w-8 h-8 rounded-full" />
                      {conversation.contact.isOnline &&
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                      }
                    </div>
                    <div className="ml-2 flex-grow min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm truncate">
                          {conversation.contact.name}
                        </span>
                        <span className="text-xs text-[rgba(0,0,0,0.6)]">
                          {conversation.lastMessage.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-[rgba(0,0,0,0.6)] truncate">
                        {conversation.lastMessage.content}
                      </p>
                    </div>
                    {conversation.lastMessage.unreadCount > 0 &&
                      <div className="ml-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {conversation.lastMessage.unreadCount}
                      </div>
                    }
                  </div>
                )}
              </div>
            </> :
            <div className="flex flex-col h-[400px]">
              <div
                className="flex items-center p-2 border-t border-[rgba(0,0,0,0.15)] cursor-pointer hover:bg-[rgba(0,0,0,0.05)]"
                onClick={() => setSelectedConversation(null)}>
                <ChevronRightIcon className="w-4 h-4 rotate-180" />
                <div className="relative ml-2">
                  <img
                    src={selectedConversation.contact.avatarUrl}
                    alt={selectedConversation.contact.name}
                    className="w-6 h-6 rounded-full" />
                  {selectedConversation.contact.isOnline &&
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div>
                  }
                </div>
                <span className="ml-2 font-semibold text-sm">
                  {selectedConversation.contact.name}
                </span>
              </div>
              <div className="flex-grow overflow-y-auto p-2">
                <MessageHistory
                  conversation={selectedConversation}
                  currentUserId={currentUser.id} />
              </div>
              <div className="p-2 border-t border-[rgba(0,0,0,0.15)]">
                <div className="relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Write a message..."
                    className="w-full bg-[rgba(0,0,0,0.05)] rounded-full py-2 pl-3 pr-10 text-sm focus:outline-none"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }} />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full ${newMessage.trim() ? 'text-blue-600 hover:bg-[rgba(0,0,0,0.08)]' : 'text-[rgba(0,0,0,0.3)]'}`}>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  );
};

export default MessagingWidget;