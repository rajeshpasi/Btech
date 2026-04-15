# Smart AI Learning Platform - Backend Integration Guide

Welcome to the **Smart AI Learning Platform** frontend repository. This document is written specifically for the **Backend Engineer** to understand the current frontend architecture, data flow, and the steps required to connect the frontend to a real backend system.

---

## 🛠 Tech Stack (Frontend)

- **Framework:** React 19 (Vite 8)
- **Styling:** Tailwind CSS v4
- **Design System:** Custom Premium Luxury Theme (Obsidian Dark Mode, Champagne Gold Light Mode, Glassmorphic UI)
- **Routing:** React Router v7
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide-React
- **State Management:** React Context (`UserProvider`, `ThemeProvider`) + localStorage persistence

---

## ✨ Major Feature Upgrade (v2.0)

This version introduces 5 major features across 17+ files, including global state management, new pages, and significantly enhanced UI/UX:

### 1. 🎯 Dynamic Dashboard (Main Page)
The dashboard is no longer just text — it's a fully visual, data-rich command center:
- **Exam Countdown Timer** — Animated flip-clock with configurable exam date (Days / Hours / Mins / Secs)
- **Daily Goals Checklist** — Interactive task list with priority tags (High/Med/Low), subject labels, and circular progress indicator
- **Syllabus Progress Overview** — Large radial chart (68% Complete) + per-subject horizontal progress bars
- **AI Recommendations** — 4 personalized suggestion cards with difficulty tags and "Powered by AI" badge
- **Quick Stats** — Study streak, hours studied, overall progress at a glance

### 2. 🗺️ Personalized Learning Path (Roadmap UI)
A brand-new page (`/learning-path`) with a vertical stepper/timeline:
- 6-step roadmap: Foundation → Core Concepts → Intermediate → Advanced → Practice → Final Revision
- Each step has status indicators (Completed ✓ / In Progress ⚡ / Locked 🔒)
- **AI Recommendation tags** on important steps (e.g., "AI Suggested Focus", "High Impact")
- Topic pills and progress summary bar
- Animated pulse ring on current step

### 3. 📚 Smart Resource Library (Enhanced Courses)
The courses page is now a full-featured resource library:
- **Difficulty badges** on every subject card (Easy 🟢 / Medium 🟡 / Hard 🔴)
- **AI Focus tag** automatically shown on hard subjects with low progress
- **Collapsible filter panel** — Filter by Difficulty, Year, and Semester
- **Search bar** for instant subject lookup
- **"Start Learning" gradient button** (replaces old "View Topics")
- 8 subjects across multiple years/semesters

### 4. 💻 Interactive Study Room
A brand-new page (`/study-room`) with a split-screen layout:
- **Left Panel:** Note-taking area (pre-filled markdown notes) + Video tab with "Coming Soon" placeholder
- **Right Panel:** AI Doubt Assistant chat interface with typing indicator, quick actions ("Explain this", "Summarize", "Quiz me")
- Save button for notes, responsive stacking on mobile
- Full chat functionality with simulated AI responses

### 5. 👤 Enhanced Profile & Settings
- **Interests Section** — 12 selectable interest chips (Data Structures, ML, Cybersecurity, etc.) for AI personalization
- **Dropdown selectors** for Year and Semester (instead of text inputs)
- **Global State Management** — Profile changes (name, program, etc.) flow to **Sidebar** and **Dashboard** greeting in real-time via `UserProvider` context
- All user data persists across page reloads via `localStorage`

---

## 📂 File & Folder Structure

We follow a **Feature-Sliced Design** architecture to keep the codebase modular and scalable.

```text
src/
├── app/                  # App-level settings
│   ├── providers/
│   │   ├── ThemeProvider.jsx      # Dark/Light mode context
│   │   └── UserProvider.jsx       # 🆕 Global user state + preferences
│   └── routes/
│       └── AppRoutes.jsx          # All route definitions
├── assets/               # Static assets
├── features/             # Feature-specific components (Modular)
│   ├── ai-assistant/
│   │   └── components/
│   │       └── ChatBubble.jsx
│   ├── courses/
│   │   └── components/
│   │       ├── SubjectCard.jsx    # 🔄 +Difficulty badges, AI tags
│   │       └── TopicList.jsx
│   └── dashboard/
│       └── components/
│           ├── WelcomeHero.jsx    # 🔄 Uses UserProvider
│           ├── QuickStats.jsx
│           ├── CourseCards.jsx
│           ├── ExamCountdown.jsx      # 🆕 Flip-clock timer
│           ├── DailyGoals.jsx         # 🆕 Interactive checklist
│           ├── AIRecommendations.jsx   # 🆕 AI suggestion cards
│           └── ProgressOverview.jsx    # 🆕 Radial + bar progress
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── SignupPage.jsx
│   ├── DashboardPage.jsx         # 🔄 6 new sections added
│   ├── CoursesPage.jsx           # 🔄 Filters + search
│   ├── SubjectDetailPage.jsx
│   ├── LearningPathPage.jsx      # 🆕 Stepper roadmap
│   ├── StudyRoomPage.jsx         # 🆕 Split-screen study room
│   ├── AIAssistantPage.jsx
│   ├── ProgressPage.jsx
│   ├── SmartRevisionPage.jsx
│   └── ProfilePage.jsx           # 🔄 Interests + context
├── shared/
│   ├── components/
│   │   ├── Sidebar.jsx           # 🔄 Uses UserProvider
│   │   ├── Layout.jsx
│   │   └── ProgressBar.jsx
│   └── constants/
│       ├── mockData.js           # 🔄 Extended with new data
│       └── navigation.js         # 🔄 +2 nav items
└── styles/
    └── index.css                 # Obsidian & Gold theme
```

**Legend:** 🆕 = New file | 🔄 = Modified file

---

## 🔗 Where Data is Coming From (Current State)

Currently, the frontend relies on **Static Mock Data** + **React Context** state. There are NO real API calls being made.

**The mock data (`mockData.js`) includes:**
- `user`: User profile details (name, email, program, year, semester).
- `subjects`: 8 subjects with progress, difficulty, year, and semester fields.
- `topics`: Detailed topic lists per subject (with important/completed flags).
- `chatMessages`: Sample AI assistant conversations.
- `revisionPlan`: Sample study schedule with daily tasks.
- `dailyGoals`: Today's study tasks with priority levels.
- `aiRecommendations`: AI-generated study suggestions (dummy data).
- `learningPath`: 6-step roadmap with status and AI tags.
- `availableInterests`: 12 interest categories for profile personalization.
- `badges`: Achievement badges (locked/unlocked).
- `weeklyProgress` / `monthlyProgress`: Chart data for progress tracking.

### State Management
- **User Data:** Managed via `UserProvider` context (React Context API) with `localStorage` persistence. Profile edits propagate to Sidebar and Dashboard instantly.
- **User Preferences:** Interests, exam date, and daily goal completions stored in `UserProvider`.
- **Theme:** Managed via `ThemeProvider` (`localStorage` + CSS classes).
- **Authentication:** Simulated via route redirects (`useNavigate`).
- **Navigation:** Handled by React Router v7 with 10 routes.

---

## 🚀 How to Connect the Backend

To fully connect this frontend to your backend APIs, follow this step-by-step approach. It is highly recommended to use a data-fetching library like **TanStack Query (React Query)** or standard `useEffect` + Axios.

### Step 1: Authentication API Routes
The `LoginPage` and `SignupPage` currently just redirect the user to the dashboard. You need to implement real JWT or Session-based Auth.

- `POST /api/auth/register` → Create user and return tokens.
- `POST /api/auth/login` → Authenticate and return tokens/cookies.
- `POST /api/auth/logout` → Invalidate session (Triggered from `ProfilePage.jsx` "Sign Out" button).

### Step 2: User Profile & Preferences APIs
In `ProfilePage.jsx`, users can edit Name, Email, Program, Year, Semester, and select Interests.
- `GET /api/user/profile` → Fetch active user profile details + interests.
- `PUT /api/user/profile` → Update user details.
- `PUT /api/user/preferences` → Update interests, exam date, daily goals.

### Step 3: Courses & Topics APIs
Replace the imports from `mockData.js` in `CoursesPage` and `SubjectDetailPage` with:
- `GET /api/courses` → Get list of courses with progress %, difficulty level, year, semester.
- `GET /api/courses?difficulty=Hard&year=3rd+Year` → Filtered course listing.
- `GET /api/courses/:id/topics` → Get detailed curriculum topics.
- `POST /api/topics/:id/complete` → Mark a specific topic as completed.

### Step 4: Document Upload & Summarization
Inside `SubjectDetailPage.jsx` ("Notes & PDFs" tab), there is a working UI simulation for uploading files.
- `POST /api/documents/upload` → Accept `.pdf / .docx / .txt` via `multipart/form-data`.
- `DELETE /api/documents/:fileId` → Remove uploaded file.
*Backend integration should parse the uploaded doc and pass it to an LLM for summarization.*

### Step 5: AI Chat Assistant (`AIAssistantPage.jsx` + `StudyRoomPage.jsx`)
- Both pages simulate AI responses with `setTimeout()`.
- Replace by calling `POST /api/chat` (HTTP) or connecting a **WebSocket** for real-time streaming AI responses.
- The Study Room chat is contextual — it can reference the notes on the left panel.

### Step 6: Smart Revision Planner (`SmartRevisionPage.jsx`)
- The UI accepts an integer (e.g., "7 days") and shows a mock plan immediately.
- Needs `POST /api/revision/generate` taking `{ "examDays": 7, "subjectId": "xxx" }`. Returns a schedule JSON.

### Step 7: Learning Path (`LearningPathPage.jsx`)
- Currently uses static `learningPath` data from mockData.
- Needs `GET /api/learning-path` → Returns personalized roadmap steps with AI-tagged importance.
- `POST /api/learning-path/:stepId/complete` → Mark a step as completed.

### Step 8: Dashboard Aggregation
- `GET /api/dashboard` → Returns exam countdown date, daily goals, AI recommendations, and progress stats in one call.
- `PUT /api/daily-goals/:id/toggle` → Toggle completion of a daily goal.
- `PUT /api/exam-date` → Set/update exam date for the countdown timer.

### Step 9: AI Recommendations Engine
- Currently dummy data in `aiRecommendations` array.
- Needs `GET /api/recommendations` → AI engine returns personalized suggestions based on progress, interests, and weak areas.

---

## 🎨 UI/UX Design Notes for Developers

The application uses an **ultra-premium design system**:
1. **Dark Mode:** "Obsidian & Gold" - Deep charcoal surfaces (`bg-surface-*`) with glowing gold accents.
2. **Light Mode:** "Champagne & Glassmorphism" - Warm golden backgrounds (`#F5EFE0`) with white frosted glass cards (`bg-white/70 backdrop-blur-xl`).
3. If you add new UI components, **do not use generic Tailwind `slate` or `white` utility classes directly**. Instead, follow the established glassmorphic classes found in `SubjectCard.jsx` or `CourseCards.jsx` to maintain the luxury aesthetic.
4. **Animations:** All page transitions use Framer Motion fadeIn. Cards use whileHover lift effects. The Exam Countdown uses spring-based digit transitions.
5. **Responsive:** All pages are fully responsive — sidebar collapses to hamburger on mobile, grids stack vertically, filters collapse.

---

## 🏃 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---

*The frontend uses `UserProvider` (React Context) at the `App.jsx` level for global user state. For production, consider migrating to **Zustand** for more complex state needs, and add **TanStack Query** for server-state management.*
