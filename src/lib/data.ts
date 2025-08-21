import type { User, Match, Post } from './types';

export const currentUser: User = {
  id: 'currentUser',
  name: 'You',
  age: 28,
  location: 'New York, NY',
  bio: 'Lover of dogs, coffee, and spontaneous adventures. Looking for someone to share laughs and good food with. My dog thinks I am cool, so I have that going for me. On uandinotai.com to find something real.',
  interests: ['Hiking', 'Photography', 'Cooking', 'Live Music', 'Dogs'],
  profilePictures: [
    'https://placehold.co/600x800.png',
    'https://placehold.co/600x800.png',
    'https://placehold.co/600x800.png',
  ],
  isPremium: true,
  isVerified: true,
};

export const users: User[] = [
  {
    id: '1',
    name: 'Jessica',
    age: 26,
    location: 'Brooklyn, NY',
    bio: "Art director by day, aspiring ceramicist by night. Looking for a partner in crime for gallery hopping and finding the best pizza slice in NYC. I'm on uandinotai.com to find a meaningful connection.",
    interests: ['Art', 'Ceramics', 'Museums', 'Indie Films'],
    profilePictures: ['https://placehold.co/600x800.png', 'https://placehold.co/600x800.png'],
    isPremium: true,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Alex',
    age: 30,
    location: 'Manhattan, NY',
    bio: "Software engineer who loves to balance screen time with trail running and rock climbing. My ideal weekend involves a long hike followed by a craft beer. Let's build something great together, both in code and in life.",
    interests: ['Running', 'Rock Climbing', 'Craft Beer', 'Technology'],
    profilePictures: ['https://placehold.co/600x800.png'],
    isVerified: true,
  },
  {
    id: '3',
    name: 'Samantha',
    age: 29,
    location: 'Queens, NY',
    bio: 'Travel nurse with a passion for exploring new cultures and cuisines. I have stories for days and I want to hear yours. Fluent in sarcasm and movie quotes.',
    interests: ['Travel', 'Foodie', 'Nursing', 'Salsa Dancing'],
    profilePictures: ['https://placehold.co/600x800.png', 'https://placehold.co/600x800.png', 'https://placehold.co/600x800.png'],
    isPremium: false,
    isVerified: false,
  },
  {
    id: '4',
    name: 'Mike',
    age: 32,
    location: 'Jersey City, NJ',
    bio: 'Finance guy who secretly wants to be a chef. I make a mean lasagna and an even meaner spreadsheet. Looking for someone who appreciates both.',
    interests: ['Cooking', 'Finance', 'Fitness', 'Whiskey'],
    profilePictures: ['https://placehold.co/600x800.png'],
    isPremium: true,
  },
  {
    id: '5',
    name: 'Emily',
    age: 27,
    location: 'Brooklyn, NY',
    bio: 'Graphic designer with a love for all things vintage. I can usually be found scouring flea markets or sketching in a park. Searching for an old soul with a modern mind on uandinotai.com.',
    interests: ['Design', 'Vintage', 'Reading', 'Cats'],
    profilePictures: ['https://placehold.co/600x800.png', 'https://placehold.co/600x800.png'],
    isVerified: true,
  },
];

export const matches: Match[] = [
  {
    id: 'match1',
    user: users[0],
    lastMessage: "That's awesome! I've been wanting to try that place.",
    lastMessageTimestamp: new Date(new Date().getTime() - 5 * 60 * 1000), // 5 minutes ago
    unreadCount: 1,
    messages: [
      { id: 'msg1', senderId: '1', text: 'Hey! I saw you like photography. Any favorite spots in the city?', timestamp: new Date(new Date().getTime() - 10 * 60 * 1000) },
      { id: 'msg2', senderId: 'currentUser', text: 'Hey Jessica! Yeah, I love shooting around DUMBO for the classic skyline views. You?', timestamp: new Date(new Date().getTime() - 8 * 60 * 1000) },
      { id: 'msg3', senderId: '1', text: "That's awesome! I've been wanting to try that place.", timestamp: new Date(new Date().getTime() - 5 * 60 * 1000) },
    ],
  },
  {
    id: 'match2',
    user: users[1],
    lastMessage: 'You too! Let me know if you do.',
    lastMessageTimestamp: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
    unreadCount: 0,
    messages: [
      { id: 'msg4', senderId: 'currentUser', text: 'Alex, your climbing photos are insane! Where was that?', timestamp: new Date(new Date().getTime() - 3 * 60 * 60 * 1000) },
      { id: 'msg5', senderId: '2', text: "Thanks! That was at The Gunks upstate. You should check it out sometime.", timestamp: new Date(new Date().getTime() - 2.5 * 60 * 60 * 1000) },
      { id: 'msg6', senderId: 'currentUser', text: 'Wow, I definitely will. Looks incredible. Have a great day!', timestamp: new Date(new Date().getTime() - 2.1 * 60 * 60 * 1000) },
      { id: 'msg7', senderId: '2', text: 'You too! Let me know if you do.', timestamp: new Date(new Date().getTime() - 2 * 60 * 60 * 1000) },
    ],
  },
  {
    id: 'match3',
    user: users[3],
    lastMessage: 'Haha, deal! My number is [blurred for non-premium]',
    lastMessageTimestamp: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), // 1 day ago
    unreadCount: 0,
    messages: [
        { id: 'msg8', senderId: '4', text: "A finance guy who can cook? You're a rare breed.", timestamp: new Date(new Date().getTime() - 25 * 60 * 60 * 1000) },
        { id: 'msg9', senderId: 'currentUser', text: 'Haha, I try to be well-rounded. I bet your lasagna is better than my pivot tables.', timestamp: new Date(new Date().getTime() - 24.5 * 60 * 60 * 1000) },
        { id: 'msg10', senderId: '4', text: 'Haha, deal! My number is [blurred for non-premium]', timestamp: new Date(new Date().getTime() - 24 * 60 * 60 * 1000) },
    ],
  },
];

export const posts: Post[] = [
    {
        id: 'post1',
        author: users[1],
        content: `Just had the most amazing climb at The Gunks this weekend! The weather was perfect. Feeling so refreshed and ready for the week. #climbing #outdoors #adventure`,
        timestamp: new Date(new Date().getTime() - 3 * 60 * 60 * 1000), // 3 hours ago
        likes: 42,
        comments: 8,
    },
    {
        id: 'post2',
        author: users[0],
        content: `Spent the afternoon at the MoMA. The new exhibition is absolutely breathtaking. Feeling so inspired! If you're an art lover, you have to check it out.`,
        timestamp: new Date(new Date().getTime() - 1.5 * 24 * 60 * 60 * 1000), // 1.5 days ago
        likes: 128,
        comments: 15,
    },
    {
        id: 'post3',
        author: users[4],
        content: `Found the cutest little vintage shop in the East Village today! Scored a beautiful 1950s dress. Can't wait to wear it out.`,
        timestamp: new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        likes: 76,
        comments: 5,
    }
]
