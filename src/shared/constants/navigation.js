import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Bot,
  BarChart3,
  User,
  Map,
  MonitorPlay,
} from 'lucide-react';

export const navItems = [
  { label: 'Dashboard',      icon: LayoutDashboard, path: '/'              },
  { label: 'My Courses',     icon: BookOpen,        path: '/courses'       },
  { label: 'Learning Path',  icon: Map,             path: '/learning-path' },
  { label: 'Study Room',     icon: MonitorPlay,     path: '/study-room'    },
  { label: 'Smart Revision', icon: Brain,           path: '/smart-revision'},
  { label: 'AI Assistant',   icon: Bot,             path: '/ai-assistant'  },
  { label: 'Progress',       icon: BarChart3,       path: '/progress'      },
  { label: 'Profile',        icon: User,            path: '/profile'       },
];
