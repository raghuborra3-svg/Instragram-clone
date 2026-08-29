import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  initialCurrentUser,
  initialPosts,
  initialStories,
  sampleUsers,
  explorePosts,
  reelsData,
  initialMessages
} from '../data/data';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation
  const [activePage, setActivePage] = useState('home');

  // Posts State
  const [posts, setPosts] = useState(initialPosts);

  // Stories State
  const [stories, setStories] = useState(initialStories);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);

  // User Profile State
  const [currentUser, setCurrentUser] = useState(initialCurrentUser);
  const [users, setUsers] = useState(sampleUsers);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Modals State
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [selectedPostForDetail, setSelectedPostForDetail] = useState(null);
  const [shareModalPost, setShareModalPost] = useState(null);

  // Direct Messages State
  const [messagesList, setMessagesList] = useState(initialMessages);
  const [activeChatUserId, setActiveChatUserId] = useState('u_1');

  // Reels State
  const [reels, setReels] = useState(reelsData);

  // Toast Notification State
  const [toast, setToast] = useState({ show: false, message: '' });

  // Function to show toast alert
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3200);
  };

  // Toggle Like for a Post
  const handleToggleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );

    if (selectedPostForDetail && selectedPostForDetail.id === postId) {
      setSelectedPostForDetail((prev) => {
        const isLiked = !prev.isLiked;
        return {
          ...prev,
          isLiked,
          likes: isLiked ? prev.likes + 1 : prev.likes - 1
        };
      });
    }
  };

  // Add Comment to Post
  const handleAddComment = (postId, text) => {
    if (!text || !text.trim()) return;

    const newComment = {
      id: 'c_' + Date.now(),
      user: currentUser.name,
      text: text.trim(),
      timestamp: 'Just now'
    };

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      })
    );

    if (selectedPostForDetail && selectedPostForDetail.id === postId) {
      setSelectedPostForDetail((prev) => ({
        ...prev,
        comments: [...prev.comments, newComment]
      }));
    }

    showToast('Comment posted! 💬');
  };

  // Toggle Save Post
  const handleToggleSave = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isSaved = !post.isSaved;
          showToast(isSaved ? 'Saved to collection 🔖' : 'Removed from saved posts');
          return {
            ...post,
            isSaved
          };
        }
        return post;
      })
    );

    if (selectedPostForDetail && selectedPostForDetail.id === postId) {
      setSelectedPostForDetail((prev) => ({
        ...prev,
        isSaved: !prev.isSaved
      }));
    }
  };

  // Create New Post
  const handleCreatePost = (newPostData) => {
    const newPostId = 'post_' + Date.now();
    const createdPost = {
      id: newPostId,
      user: {
        name: currentUser.name,
        username: currentUser.username
      },
      image: newPostData.image,
      caption: newPostData.caption,
      likes: 0,
      isLiked: false,
      isSaved: false,
      timestamp: 'JUST NOW',
      comments: []
    };

    setPosts([createdPost, ...posts]);

    const userGridPost = {
      id: 'user_' + newPostId,
      image: newPostData.image,
      caption: newPostData.caption,
      likes: 0,
      commentsCount: 0,
      timestamp: 'JUST NOW'
    };

    setCurrentUser((prev) => ({
      ...prev,
      postsCount: prev.postsCount + 1,
      posts: [userGridPost, ...prev.posts]
    }));

    setIsCreatePostOpen(false);
    showToast('New post published! 📸✨');
  };

  // Follow / Unfollow user
  const handleToggleFollow = (userId) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => {
        if (u.id === userId) {
          const newFollowing = !u.isFollowing;
          showToast(newFollowing ? `Followed @${u.username}` : `Unfollowed @${u.username}`);
          return { ...u, isFollowing: newFollowing };
        }
        return u;
      })
    );
  };

  // Update Profile
  const handleUpdateProfile = (updatedData) => {
    setCurrentUser((prev) => ({
      ...prev,
      name: updatedData.name || prev.name,
      bio: updatedData.bio || prev.bio,
      website: updatedData.website || prev.website
    }));
    setIsEditProfileOpen(false);
    showToast('Profile updated successfully! ✨');
  };

  // Stories interaction
  const openStory = (index) => {
    setStories((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, hasSeen: true } : s))
    );
    setActiveStoryIndex(index);
  };

  const closeStory = () => {
    setActiveStoryIndex(null);
  };

  const nextStory = () => {
    if (activeStoryIndex !== null && activeStoryIndex < stories.length - 1) {
      openStory(activeStoryIndex + 1);
    } else {
      closeStory();
    }
  };

  const prevStory = () => {
    if (activeStoryIndex !== null && activeStoryIndex > 0) {
      openStory(activeStoryIndex - 1);
    }
  };

  // Reel interactions
  const handleToggleReelLike = (reelId) => {
    setReels((prev) =>
      prev.map((r) => {
        if (r.id === reelId) {
          const isLiked = !r.isLiked;
          return {
            ...r,
            isLiked,
            likes: isLiked ? r.likes + 1 : r.likes - 1
          };
        }
        return r;
      })
    );
  };

  // Send Direct Message
  const handleSendMessage = (text) => {
    if (!text || !text.trim()) return;

    const newMsg = {
      id: 'm_' + Date.now(),
      sender: 'me',
      text: text.trim(),
      timestamp: 'Just now'
    };

    setMessagesList((prev) =>
      prev.map((conv) => {
        if (conv.userId === activeChatUserId) {
          return {
            ...conv,
            messages: [...conv.messages, newMsg]
          };
        }
        return conv;
      })
    );
  };

  // Computed: Filtered Users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.bio.toLowerCase().includes(q)
    );
  }, [searchQuery, users]);

  // Saved Posts Computed Array
  const savedPosts = useMemo(() => {
    return posts.filter((p) => p.isSaved);
  }, [posts]);

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        posts,
        handleToggleLike,
        handleAddComment,
        handleToggleSave,
        handleCreatePost,
        savedPosts,
        stories,
        activeStoryIndex,
        openStory,
        closeStory,
        nextStory,
        prevStory,
        currentUser,
        users,
        handleToggleFollow,
        handleUpdateProfile,
        searchQuery,
        setSearchQuery,
        filteredUsers,
        isCreatePostOpen,
        setIsCreatePostOpen,
        isEditProfileOpen,
        setIsEditProfileOpen,
        selectedPostForDetail,
        setSelectedPostForDetail,
        shareModalPost,
        setShareModalPost,
        reels,
        handleToggleReelLike,
        messagesList,
        activeChatUserId,
        setActiveChatUserId,
        handleSendMessage,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
