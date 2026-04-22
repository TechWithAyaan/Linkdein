export type Message = {
  id: string;
  content: string;
  timestamp: string;
  senderId: string;
  status: 'sent' | 'delivered' | 'read';
  reactions?: string[];
};
export type Conversation = {
  id: string;
  contact: {
    id: string;
    name: string;
    avatarUrl: string;
    isOnline: boolean;
    lastSeen?: string;
  };
  messages: Message[];
  lastMessage: {
    content: string;
    timestamp: string;
    unreadCount: number;
  };
  isTyping?: boolean;
};
export const currentUser = {
  id: "current-user",
  name: "You",
  avatarUrl: "https://picsum.photos/32/32?random=me"
};
export const sampleConversations: Conversation[] = [
{
  id: "1",
  contact: {
    id: "sarah",
    name: "Sarah Chen",
    avatarUrl: "https://picsum.photos/32/32?random=1",
    isOnline: true,
    lastSeen: "Just now"
  },
  messages: [
  {
    id: "1",
    content: "Hey, how's the project coming along?",
    timestamp: "2:30 PM",
    senderId: "sarah",
    status: "read"
  },
  {
    id: "2",
    content: "Making good progress! Just finished the main feature.",
    timestamp: "2:31 PM",
    senderId: "current-user",
    status: "delivered"
  },
  {
    id: "3",
    content: "That sounds great! Let's sync up tomorrow",
    timestamp: "2:32 PM",
    senderId: "sarah",
    status: "sent",
    reactions: ["👍"]
  }],

  lastMessage: {
    content: "That sounds great! Let's sync up tomorrow",
    timestamp: "2m",
    unreadCount: 2
  }
},
{
  id: "2",
  contact: {
    id: "alex",
    name: "Alex Thompson",
    avatarUrl: "https://picsum.photos/32/32?random=2",
    isOnline: true,
    lastSeen: "Just now"
  },
  messages: [
  {
    id: "1",
    content: "I've reviewed the changes you sent",
    timestamp: "1:20 PM",
    senderId: "current-user",
    status: "read"
  },
  {
    id: "2",
    content: "Thanks for the update!",
    timestamp: "1:30 PM",
    senderId: "alex",
    status: "read"
  }],

  lastMessage: {
    content: "Thanks for the update!",
    timestamp: "1h",
    unreadCount: 0
  }
},
{
  id: "3",
  contact: {
    id: "michael",
    name: "Michael Rodriguez",
    avatarUrl: "https://picsum.photos/32/32?random=3",
    isOnline: false,
    lastSeen: "2h ago"
  },
  messages: [
  {
    id: "1",
    content: "Can you review the latest changes?",
    timestamp: "11:20 AM",
    senderId: "michael",
    status: "read"
  }],

  lastMessage: {
    content: "Can you review the latest changes?",
    timestamp: "3h",
    unreadCount: 1
  },
  isTyping: true
}];