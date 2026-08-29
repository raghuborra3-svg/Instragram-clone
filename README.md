# 📸 SocialConnect - Modern Social Media Web App

A clean, responsive, and feature-rich **Instagram-style Social Media Application** named **SocialConnect**, built with **React.js (v19)**, **Tailwind CSS (v4)**, and modern **JavaScript (ES6+)**.

---

## 🌟 Overview & Highlights

- **100% Frontend-Only**: Reactive React functional components and modular state using React Hooks.
- **Authentic Instagram Layout**: Fixed responsive left navigation sidebar (full labels on desktop, icon-only on tablet, top header + bottom navigation bar on mobile).
- **Photo-Free Initials Avatars**: Generates colored monogram avatar badges with gradients for all profiles instead of user photos.
- **Clean Posts**: Sleek post design without location tags.
- **Rich Interactions**: Double-click heart bursts, story progress timer viewer, like/unlike toggle, comment posting with emoji shortcuts, bookmarks, and direct messages.

---

## 🚀 Key Features

### 1. 🧭 Authentic Instagram Layout & Navigation
- **Left Navigation Sidebar** on desktop/tablet:
  - Brand Logo: **SocialConnect**
  - Navigation icons & labels: **Home**, **Search** (with slide-out drawer), **Explore**, **Reels**, **Messages**, **Notifications**, **Create**, **Profile**, and **More** menu.
  - Collapses to compact icon-only bar on medium screens and slide-out drawers.
- **Mobile Experience**:
  - Clean top header (Logo + Notifications + Messages) and fixed bottom navigation bar.

### 2. ⭕ Stories Section & Interactive Viewer
- Horizontal scrolling carousel of stories with gradient unread borders and avatar initials.
- Fullscreen Story Viewer modal with auto-advancing 5-second progress bars, pause on hold, previous/next controls, and quick story replies.

### 3. 📰 Interactive Feed (Posts)
- **Header**: Avatar badge, username, timestamp dot, options menu (No locations).
- **Independent Like System**: Animated heart toggle with real-time like count changes per post.
- **Double-Tap to Like**: Double-click on any image to trigger the pop-up heart burst animation.
- **Comment System**: Add comments with instant state updates, timestamp, and quick emoji reaction pills (❤️, 🔥, 😍, 👏, ☕, 🙌).
- **Save / Bookmark**: Save posts to view in the Profile "Saved" tab.
- **Share**: Share modal with friends list and direct link copy with toast notification.

### 4. 👤 User Profile (Alex Rivera)
- Profile avatar badge, posts count, followers count, following count, bio, and website link.
- **Edit Profile Modal**: Modify Name, Bio, and Website.
- Tab switcher: **POSTS** | **SAVED** | **TAGGED** with responsive post grids and hover metrics.

### 5. 🔍 Explore Page
- Category tags (*All, Photography, Food, Tech, Travel, Architecture, Nature, Lifestyle*).
- Dynamic photo grid with hover like/comment stats and full detail modal.

### 6. 🎬 Reels Section
- Vertical video-style cards with sound mute toggle, creator profiles, audio tags, and real-time like/share counters.

### 7. 💬 Direct Messages
- Chat sidebar with contacts and active chat window to send and receive real-time messages.

### 8. ➕ Create New Post
- Modal to publish new posts with preset photo selector, custom image URL input, live preview, and caption.

---

## 🛠️ Project Structure

```text
src/
├── components/
│   ├── Avatar.jsx            # Dynamic initials-based gradient avatar badge
│   ├── BottomNav.jsx         # Mobile bottom navigation bar
│   ├── CreatePostModal.jsx   # Create & publish new posts
│   ├── EditProfileModal.jsx   # Edit user profile information
│   ├── LeftSidebar.jsx       # Instagram-style fixed left navigation sidebar
│   ├── Post.jsx              # Main feed post card
│   ├── PostDetailModal.jsx   # Detailed post view modal
│   ├── ShareModal.jsx        # Post share modal
│   ├── Sidebar.jsx           # Desktop right sidebar with suggestions
│   ├── Stories.jsx           # Stories carousel
│   ├── StoryViewerModal.jsx  # Interactive story viewer with progress
│   ├── Toast.jsx             # Floating notification alerts
│   └── TopHeader.jsx         # Mobile top header with logo & actions
├── context/
│   └── AppContext.jsx        # Central state management
├── data/
│   └── data.js               # Mock data (users, posts, stories, reels, chats)
├── pages/
│   ├── Explore.jsx           # Explore grid & category filters
│   ├── Home.jsx              # Feed, stories & sidebar
│   ├── Messages.jsx          # Direct messages chat window
│   ├── Profile.jsx           # User profile, stats & tabs
│   └── Reels.jsx             # Vertical reels player UI
├── App.jsx                   # Main layout and view routing
├── index.css                 # Tailwind CSS & animations
└── main.jsx                  # React application entry point
```

---

## 💻 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```
