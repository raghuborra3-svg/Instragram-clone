// Central Data Store for SocialConnect
// Common Telugu names for users, clean monogram avatars, and no locations.

export const initialCurrentUser = {
  id: 'current_user',
  name: 'Raghu Varun',
  username: 'raghuvarun',
  bio: '✨ Frontend Developer & Digital Creator\n📸 Capturing moments & crafting clean UI\n☕ Coffee & photography enthusiast',
  website: 'https://socialconnect.app/raghuvarun',
  postsCount: 4,
  followersCount: 1420,
  followingCount: 485,
  posts: [
    {
      id: 'p_user_1',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
      caption: 'Building the new SocialConnect web experience! 🚀💻 #WebDev #React #UI',
      likes: 184,
      commentsCount: 24,
      timestamp: '2 DAYS AGO'
    },
    {
      id: 'p_user_2',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80',
      caption: 'Quiet evening under the starlit sky 🌌 Peace and calm.',
      likes: 312,
      commentsCount: 42,
      timestamp: '5 DAYS AGO'
    },
    {
      id: 'p_user_3',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      caption: 'Fresh morning roast coffee ☕ What a great way to start the day.',
      likes: 245,
      commentsCount: 18,
      timestamp: '1 WEEK AGO'
    },
    {
      id: 'p_user_4',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
      caption: 'Endless horizon and warm ocean breeze 🌊',
      likes: 420,
      commentsCount: 56,
      timestamp: '2 WEEKS AGO'
    }
  ]
};

export const sampleUsers = [
  {
    id: 'u_1',
    name: 'Ravi Kumar',
    username: 'ravikumar',
    bio: 'Photographer 📸 | Visual storyteller | Chasing golden hour',
    isFollowing: true
  },
  {
    id: 'u_2',
    name: 'Sravani Reddy',
    username: 'sravani_reddy',
    bio: 'Artist 🎨 | Minimalist | Architecture & design lover',
    isFollowing: false
  },
  {
    id: 'u_3',
    name: 'Kiran Teja',
    username: 'kiranteja_dev',
    bio: 'Software Engineer 💻 | Open source contributor | Fitness 🏋️‍♂️',
    isFollowing: true
  },
  {
    id: 'u_4',
    name: 'Anusha',
    username: 'anusha_v',
    bio: 'Culinary explorer 🍲 | Coffee & Brunch fanatic',
    isFollowing: false
  },
  {
    id: 'u_5',
    name: 'Vamsi Krishna',
    username: 'vamsi_krishna',
    bio: 'Music & Acoustic guitar 🎸 | Indie artist',
    isFollowing: true
  },
  {
    id: 'u_6',
    name: 'Keerthi',
    username: 'keerthi_official',
    bio: 'Creative Director 🎬 | Visual arts & editorial ✨',
    isFollowing: false
  },
  {
    id: 'u_7',
    name: 'Sai Kiran',
    username: 'sai_kiran',
    bio: 'Backpacker 🏕️ | Mountain trails & nature captures',
    isFollowing: true
  },
  {
    id: 'u_8',
    name: 'Harika',
    username: 'harika_gowd',
    bio: 'Urban photography & street architecture 🏙️',
    isFollowing: false
  },
  {
    id: 'u_9',
    name: 'Pranavi',
    username: 'pranavi_arts',
    bio: 'Mandala Artist 🎨 | Colors & Patterns',
    isFollowing: false
  },
  {
    id: 'u_10',
    name: 'Nikhil',
    username: 'nikhil_roy',
    bio: 'Tech enthusiast 🚀 | Minimalist desk setups',
    isFollowing: true
  }
];

export const initialStories = [
  {
    id: 's_1',
    userId: 'u_1',
    user: 'Ravi',
    username: 'ravikumar',
    storyImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&auto=format&fit=crop&q=80',
    caption: 'Sunset hues painting the sky today! 🌇✨',
    timestamp: '2h ago',
    hasSeen: false
  },
  {
    id: 's_2',
    userId: 'u_2',
    user: 'Sravani',
    username: 'sravani_reddy',
    storyImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1080&auto=format&fit=crop&q=80',
    caption: 'Sunday studio workspace setup 📐🎨',
    timestamp: '4h ago',
    hasSeen: false
  },
  {
    id: 's_3',
    userId: 'u_3',
    user: 'Kiran',
    username: 'kiranteja_dev',
    storyImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1080&auto=format&fit=crop&q=80',
    caption: 'Late night code sprint 💻⚡ Building exciting things!',
    timestamp: '5h ago',
    hasSeen: false
  },
  {
    id: 's_4',
    userId: 'u_4',
    user: 'Anusha',
    username: 'anusha_v',
    storyImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&auto=format&fit=crop&q=80',
    caption: 'Fresh artisan woodfired pizza for dinner! 🍕🔥',
    timestamp: '7h ago',
    hasSeen: false
  },
  {
    id: 's_5',
    userId: 'u_5',
    user: 'Vamsi',
    username: 'vamsi_krishna',
    storyImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1080&auto=format&fit=crop&q=80',
    caption: 'Acoustic jam session with original melodies 🎸🎶',
    timestamp: '9h ago',
    hasSeen: false
  },
  {
    id: 's_6',
    userId: 'u_6',
    user: 'Keerthi',
    username: 'keerthi_official',
    storyImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1080&auto=format&fit=crop&q=80',
    caption: 'New visual lookbook gallery launching soon! ✨📸',
    timestamp: '11h ago',
    hasSeen: false
  },
  {
    id: 's_7',
    userId: 'u_7',
    user: 'Sai',
    username: 'sai_kiran',
    storyImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1080&auto=format&fit=crop&q=80',
    caption: 'Morning mountain trek through misty pine valleys 🌲🏔️',
    timestamp: '14h ago',
    hasSeen: true
  },
  {
    id: 's_8',
    userId: 'u_8',
    user: 'Harika',
    username: 'harika_gowd',
    storyImage: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1080&auto=format&fit=crop&q=80',
    caption: 'Fresh morning brew and quiet reading moments ☕🌿',
    timestamp: '18h ago',
    hasSeen: true
  }
];

export const initialPosts = [
  {
    id: 'post_1',
    user: {
      name: 'Ravi Kumar',
      username: 'ravikumar'
    },
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&auto=format&fit=crop&q=80',
    caption: 'Golden hour warmth across the valley peaks 🌄 Love finding quiet viewpoints like this.',
    likes: 342,
    isLiked: false,
    isSaved: false,
    timestamp: '2 HOURS AGO',
    comments: [
      { id: 'c1', user: 'Sravani Reddy', text: 'Incredible lighting and composition! ✨', timestamp: '1h ago' },
      { id: 'c2', user: 'Kiran Teja', text: 'Looks so peaceful Ravi!', timestamp: '45m ago' }
    ]
  },
  {
    id: 'post_2',
    user: {
      name: 'Sravani Reddy',
      username: 'sravani_reddy'
    },
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1080&auto=format&fit=crop&q=80',
    caption: 'Midday coffee break ☕ Nothing beats a perfectly brewed cup on a pleasant afternoon.',
    likes: 518,
    isLiked: true,
    isSaved: true,
    timestamp: '4 HOURS AGO',
    comments: [
      { id: 'c3', user: 'Harika', text: 'Coffee art on point! ☕❤️', timestamp: '3h ago' },
      { id: 'c4', user: 'Raghu Varun', text: 'Great vibe! Love the aesthetics.', timestamp: '2h ago' }
    ]
  },
  {
    id: 'post_3',
    user: {
      name: 'Kiran Teja',
      username: 'kiranteja_dev'
    },
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1080&auto=format&fit=crop&q=80',
    caption: 'Collaborative product workshop with the team! Excited for what we are building together 💻🔥',
    likes: 429,
    isLiked: false,
    isSaved: false,
    timestamp: '7 HOURS AGO',
    comments: [
      { id: 'c5', user: 'Vamsi Krishna', text: 'Keep crushing it team! 🚀', timestamp: '5h ago' }
    ]
  },
  {
    id: 'post_4',
    user: {
      name: 'Anusha',
      username: 'anusha_v'
    },
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&auto=format&fit=crop&q=80',
    caption: 'Woodfired artisan crust and fresh basil leaves 🍕 Perfect family dinner night!',
    likes: 673,
    isLiked: false,
    isSaved: false,
    timestamp: '12 HOURS AGO',
    comments: [
      { id: 'c6', user: 'Keerthi', text: 'Mouthwatering! Looks delicious 🤤', timestamp: '10h ago' },
      { id: 'c7', user: 'Sai Kiran', text: 'Food cravings activated 😋', timestamp: '8h ago' }
    ]
  },
  {
    id: 'post_5',
    user: {
      name: 'Vamsi Krishna',
      username: 'vamsi_krishna'
    },
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1080&auto=format&fit=crop&q=80',
    caption: 'Acoustic melodies & songwriting sessions 🎸 Good music makes every day brighter.',
    likes: 780,
    isLiked: true,
    isSaved: false,
    timestamp: '1 DAY AGO',
    comments: [
      { id: 'c8', user: 'Ravi Kumar', text: 'Can not wait to hear the full track! 🎶', timestamp: '20h ago' }
    ]
  },
  {
    id: 'post_6',
    user: {
      name: 'Keerthi',
      username: 'keerthi_official'
    },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1080&auto=format&fit=crop&q=80',
    caption: 'Clean geometric lines and glass reflections 🏙️ Modern architecture always inspires me.',
    likes: 814,
    isLiked: false,
    isSaved: false,
    timestamp: '1 DAY AGO',
    comments: [
      { id: 'c9', user: 'Pranavi', text: 'Brilliant symmetry in this shot 📐', timestamp: '18h ago' }
    ]
  },
  {
    id: 'post_7',
    user: {
      name: 'Sai Kiran',
      username: 'sai_kiran'
    },
    image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=1080&auto=format&fit=crop&q=80',
    caption: 'Nature walks and fresh morning trails 🌿 Finding beauty in simple peaceful moments.',
    likes: 541,
    isLiked: false,
    isSaved: false,
    timestamp: '2 DAYS AGO',
    comments: [
      { id: 'c10', user: 'Sravani Reddy', text: 'So green and serene 🕊️', timestamp: '1d ago' }
    ]
  }
];

export const explorePosts = [
  {
    id: 'exp_1',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80',
    likes: 1240,
    comments: 88,
    category: 'Photography',
    user: 'Ravi Kumar',
    caption: 'Misty valley landscapes and mountain ridges'
  },
  {
    id: 'exp_2',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80',
    likes: 2150,
    comments: 134,
    category: 'Food',
    user: 'Anusha',
    caption: 'Gourmet handcrafted woodfired pizza'
  },
  {
    id: 'exp_3',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80',
    likes: 980,
    comments: 65,
    category: 'Tech',
    user: 'Kiran Teja',
    caption: 'Modern creative software workspace'
  },
  {
    id: 'exp_4',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    likes: 1650,
    comments: 92,
    category: 'Food',
    user: 'Sravani Reddy',
    caption: 'Warm specialty coffee latte art'
  },
  {
    id: 'exp_5',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80',
    likes: 3100,
    comments: 210,
    category: 'Travel',
    user: 'Sai Kiran',
    caption: 'Road trip into the open mountain trails'
  },
  {
    id: 'exp_6',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
    likes: 1420,
    comments: 79,
    category: 'Architecture',
    user: 'Keerthi',
    caption: 'Futuristic glass architecture reflections'
  },
  {
    id: 'exp_7',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop&q=80',
    likes: 1890,
    comments: 112,
    category: 'Nature',
    user: 'Vamsi Krishna',
    caption: 'Starlit night sky over snowy mountains'
  },
  {
    id: 'exp_8',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
    likes: 870,
    comments: 48,
    category: 'Lifestyle',
    user: 'Harika',
    caption: 'Morning brew and peaceful reading space'
  },
  {
    id: 'exp_9',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
    likes: 2430,
    comments: 160,
    category: 'Travel',
    user: 'Raghu Varun',
    caption: 'Warm coastline and gentle turquoise ocean waves'
  }
];

export const reelsData = [
  {
    id: 'reel_1',
    user: {
      name: 'Ravi Kumar',
      username: 'ravikumar'
    },
    videoUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&auto=format&fit=crop&q=80',
    caption: 'Chasing the golden hour mist over mountain ridges 🌄✨ #Landscape #Cinematic',
    audio: 'Original Audio - Cinematic Acoustic Vibes 🎵',
    likes: 14200,
    comments: 532,
    shares: 890,
    isLiked: false
  },
  {
    id: 'reel_2',
    user: {
      name: 'Keerthi',
      username: 'keerthi_official'
    },
    videoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1080&auto=format&fit=crop&q=80',
    caption: '3 architecture tips for capturing dramatic perspective and lines 📐✨ #DesignInspo',
    audio: 'Trending Audio - LoFi Chill Beats 🎶',
    likes: 28400,
    comments: 1120,
    shares: 2450,
    isLiked: true
  },
  {
    id: 'reel_3',
    user: {
      name: 'Anusha',
      username: 'anusha_v'
    },
    videoUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&auto=format&fit=crop&q=80',
    caption: 'Fresh artisan sourdough pizza slice sound! 🍕🔥 #FoodieVibes #Cooking',
    audio: 'Foodie Vibes - Acoustic Guitar Beat 🎸',
    likes: 45600,
    comments: 2310,
    shares: 5800,
    isLiked: false
  }
];

export const initialMessages = [
  {
    userId: 'u_1',
    user: {
      name: 'Ravi Kumar',
      username: 'ravikumar',
      status: 'Online'
    },
    messages: [
      { id: 'm1_1', sender: 'them', text: 'Hey Raghu! Good morning! ☀️', timestamp: '9:15 AM' },
      { id: 'm1_2', sender: 'me', text: 'Good morning Ravi! How are you doing today?', timestamp: '9:18 AM' },
      { id: 'm1_3', sender: 'them', text: 'Doing great! Are we still catching up for coffee this evening? ☕', timestamp: '9:22 AM' },
      { id: 'm1_4', sender: 'me', text: 'Yes definitely! Around 5:30 PM works great for me. Let us meet at our usual spot.', timestamp: '9:25 AM' },
      { id: 'm1_5', sender: 'them', text: 'Perfect! I also brought the new camera lens I was telling you about yesterday. Want to take a few test shots.', timestamp: '9:30 AM' },
      { id: 'm1_6', sender: 'me', text: 'Awesome, looking forward to it! See you soon 📸', timestamp: '9:32 AM' }
    ]
  },
  {
    userId: 'u_2',
    user: {
      name: 'Sravani Reddy',
      username: 'sravani_reddy',
      status: 'Active 10m ago'
    },
    messages: [
      { id: 'm2_1', sender: 'them', text: 'Hi Raghu! Loved the UI design you posted yesterday ✨', timestamp: 'Yesterday' },
      { id: 'm2_2', sender: 'me', text: 'Thanks a lot Sravani! Put a lot of effort into making the layout clean and modern.', timestamp: 'Yesterday' },
      { id: 'm2_3', sender: 'them', text: 'It really shows! The color palette is super soothing. Do you have any good cafe recommendations to work from this weekend?', timestamp: 'Yesterday' },
      { id: 'm2_4', sender: 'me', text: 'Yes, Roastery Coffee House has great quiet corners and high-speed Wi-Fi! You will love the vibe 🌿', timestamp: 'Yesterday' },
      { id: 'm2_5', sender: 'them', text: 'That sounds ideal, will check it out on Saturday. Thank you so much! 😊', timestamp: 'Yesterday' }
    ]
  },
  {
    userId: 'u_3',
    user: {
      name: 'Kiran Teja',
      username: 'kiranteja_dev',
      status: 'Active now'
    },
    messages: [
      { id: 'm3_1', sender: 'them', text: 'Bro! Did you check out the new Tailwind CSS v4 update? 🚀', timestamp: '11:00 AM' },
      { id: 'm3_2', sender: 'me', text: 'Yes! The new Vite integration is blazing fast. Migrated this SocialConnect project to it.', timestamp: '11:05 AM' },
      { id: 'm3_3', sender: 'them', text: 'Nice! Also are you coming to the gym today evening? Leg day today 💪', timestamp: '11:15 AM' },
      { id: 'm3_4', sender: 'me', text: 'Haha oh no, leg day is tough! But yeah I will be there by 7 PM.', timestamp: '11:18 AM' },
      { id: 'm3_5', sender: 'them', text: 'Let us go! Do not skip squats bro 😂', timestamp: '11:20 AM' }
    ]
  },
  {
    userId: 'u_4',
    user: {
      name: 'Anusha',
      username: 'anusha_v',
      status: 'Active 1h ago'
    },
    messages: [
      { id: 'm4_1', sender: 'them', text: 'Raghu! Have you tried the new woodfired pizza place nearby? 🍕🤤', timestamp: '2 days ago' },
      { id: 'm4_2', sender: 'me', text: 'Not yet! Is it really as good as everyone says?', timestamp: '2 days ago' },
      { id: 'm4_3', sender: 'them', text: 'The sourdough crust is incredible! We should plan a group brunch this Sunday with everyone.', timestamp: '2 days ago' },
      { id: 'm4_4', sender: 'me', text: 'Count me in! Let us ping Ravi and Keerthi too.', timestamp: '2 days ago' },
      { id: 'm4_5', sender: 'them', text: 'Awesome, I will create a quick group plan! 🎉', timestamp: '2 days ago' }
    ]
  },
  {
    userId: 'u_5',
    user: {
      name: 'Vamsi Krishna',
      username: 'vamsi_krishna',
      status: 'Online'
    },
    messages: [
      { id: 'm5_1', sender: 'them', text: 'Hey bro, just finished recording an acoustic guitar cover! 🎸🎶', timestamp: '12:45 PM' },
      { id: 'm5_2', sender: 'me', text: 'Whoa send it over! Which song did you pick?', timestamp: '12:50 PM' },
      { id: 'm5_3', sender: 'them', text: 'Did a chill fingerstyle cover of an AR Rahman melody. Uploading the reel soon!', timestamp: '1:00 PM' },
      { id: 'm5_4', sender: 'me', text: 'Can not wait to hear it! Your tone on the Yamaha acoustic is always warm.', timestamp: '1:05 PM' },
      { id: 'm5_5', sender: 'them', text: 'Thanks brother! Let us jam together this weekend 🙌', timestamp: '1:10 PM' }
    ]
  },
  {
    userId: 'u_6',
    user: {
      name: 'Keerthi',
      username: 'keerthi_official',
      status: 'Active 25m ago'
    },
    messages: [
      { id: 'm6_1', sender: 'them', text: 'Hey Raghu, loved your clean minimalist profile layout! 👏✨', timestamp: '3 days ago' },
      { id: 'm6_2', sender: 'me', text: 'Thanks Keerthi! We removed unnecessary clutter and kept it focused on content.', timestamp: '3 days ago' },
      { id: 'm6_3', sender: 'them', text: 'Exactly how social apps should be. Are you attending the design meetup on Thursday?', timestamp: '3 days ago' },
      { id: 'm6_4', sender: 'me', text: 'Yes, registered for the front row! See you there around 4 PM.', timestamp: '3 days ago' },
      { id: 'm6_5', sender: 'them', text: 'Great, see you then! 👋', timestamp: '3 days ago' }
    ]
  }
];

export const presetPostImages = [
  { label: 'Mountain Sunrise', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Espresso Coffee', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Artisan Pizza', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Modern Workspace', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Architecture Lines', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Green Forest Trail', url: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Ocean Horizon', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080&auto=format&fit=crop&q=80' },
  { label: 'Starlit Mountains', url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1080&auto=format&fit=crop&q=80' }
];
