export type User = {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  interests: string[];
  profilePictures: string[];
  isPremium?: boolean;
  isVerified?: boolean;
};

export type Message = {
  id: string;
  senderId: 'currentUser' | string;
  text: string;
  timestamp: Date;
};

export type Match = {
  id: string;
  user: User;
  messages: Message[];
  lastMessage: string;
  lastMessageTimestamp: Date;
  unreadCount: number;
};

export type Post = {
    id: string;
    author: User;
    content: string;
    timestamp: Date;
    likes: number;
    comments: number;
};
