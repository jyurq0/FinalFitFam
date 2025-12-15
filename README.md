# FitMatch - Fitness Social App MVP

A modern fitness social app inspired by Hinge, focused on finding gym partners, joining challenges, and sharing fitness content.

## Features

### Core Functionality

#### 1. **Login / Signup**
- Beautiful gradient interface inspired by Hinge
- Mock authentication (use any email/password to test)
- Seamless transition to onboarding for new users

#### 2. **Onboarding Flow**
- Multi-step form with progress tracking
- Collects comprehensive fitness profile:
  - Personal info (name, age, height, weight)
  - Fitness goals
  - Workout preferences and times
  - Gym location
  - Training stats (bench, squat, deadlift)
  - Experience level and training type
- Smooth animations between steps

#### 3. **Main Feed (Swipe Interface)**
- Hinge-style profile cards with detailed information
- Swipe right to like, left to pass
- Smooth card animations using Framer Motion
- Shows comprehensive profiles including:
  - Photos and bio
  - Fitness goals and training type
  - Gym location
  - Current lifting stats
  - Hinge-style prompts and answers
- Match notifications with celebration animations
- Free users: 1 match every 3 weeks
- Premium users: Unlimited matches

#### 4. **Matches + Messages**
- Unified interface showing all matches
- Lock overlay for free users
- Premium users can message freely
- Real-time chat interface
- Match cards show profile previews

#### 5. **Challenges**
- Browse fitness competitions
- Three categories: College, All Ages, Strength
- Join/leave challenges
- View leaderboards with rankings
- Challenge details include:
  - Participant count
  - Duration
  - Prize information
  - Active/Upcoming status
- "My Challenges" section for joined competitions

#### 6. **Profile**
- View and edit personal information
- Display subscription status (Free/Premium)
- Show lifting stats
- Edit mode for updating profile
- Logout functionality

### Premium vs Free Features

**Free Users:**
- 1 match every 3 weeks
- Cannot message matches
- Can browse profiles and challenges
- See upgrade prompts at key moments

**Premium Users:**
- Unlimited matches
- Unlimited messaging
- Join exclusive challenges
- Premium badge on profile
- Special recognition

### Upgrade Prompts

The app shows contextual upgrade modals when:
1. User reaches their match limit
2. User successfully matches (to unlock messaging)
3. User tries to message without premium
4. User manually clicks upgrade button

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **LocalStorage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── BottomNav.jsx          # Bottom navigation bar
│   ├── ProfileCard.jsx        # Swipeable profile cards
│   └── UpgradeModal.jsx       # Premium upgrade modal
├── context/
│   └── AuthContext.jsx        # User state management
├── data/
│   └── mockData.js            # Mock profiles, challenges, posts
├── pages/
│   ├── Login.jsx              # Login/signup page
│   ├── Onboarding.jsx         # Multi-step onboarding
│   ├── Feed.jsx               # Main swipe feed
│   ├── Chat.jsx               # Matches and messaging
│   ├── Challenges.jsx         # Fitness challenges
│   └── Profile.jsx            # User profile
├── App.jsx                    # Main app with routing
├── index.css                  # Global styles with Tailwind
└── main.jsx                   # App entry point
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

### Testing the App

1. **Sign Up**: Use any email/password (e.g., test@test.com / password)
2. **Complete Onboarding**: Fill out the multi-step form
3. **Swipe on Profiles**: Like or pass on gym partners
4. **Match Experience**: Get match notifications (50% chance on likes)
5. **Try Messaging**: See the premium lock on matches
6. **Join Challenges**: Browse and join fitness competitions
7. **Edit Profile**: Update your information
8. **Test Premium**: Click upgrade buttons to see premium modals

### Simulating Premium Access

To test premium features, modify the AuthContext to set `isPremium` to `true`, or click the upgrade button and modify the `upgradeToPremium` function.

## Key Features Demonstrated

### For Investors/Stakeholders

This MVP demonstrates:

1. **User Engagement**
   - Addictive swipe mechanics
   - Beautiful, modern UI
   - Smooth animations and transitions

2. **Monetization Strategy**
   - Clear free vs premium tiers
   - Strategic upgrade prompts
   - Value proposition communication

3. **Social Features**
   - Matching system
   - Messaging platform
   - Community challenges

4. **Gamification**
   - Fitness challenges
   - Leaderboards
   - Progress tracking

5. **User Retention**
   - Profile customization
   - Goal-based matching
   - Community engagement

## Customization

### Adding New Profiles

Edit `src/data/mockData.js` and add profiles to the `mockProfiles` array.

### Adding New Challenges

Edit `src/data/mockData.js` and add challenges to the `mockChallenges` array.

### Changing Colors/Theme

Edit `tailwind.config.js` to modify the color scheme:
```js
colors: {
  primary: '#6C63FF',    // Purple
  secondary: '#FF6584',  // Pink
}
```

## Future Enhancements

For a production version, consider adding:

- Real backend API integration
- User authentication with OAuth
- Real-time messaging with WebSockets
- Push notifications
- Photo upload functionality
- Geolocation-based matching
- Payment integration (Stripe/PayPal)
- Analytics and tracking
- Admin dashboard
- Content moderation
- Social sharing features
- Workout tracking
- Progress photos timeline

## Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## License

This is an MVP for demonstration purposes only.

---

**Built with ❤️ for the fitness community**
# FitFam
