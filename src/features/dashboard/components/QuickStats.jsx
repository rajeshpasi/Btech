import { motion } from 'framer-motion';
import { TrendingUp, Flame, CheckCircle2 } from 'lucide-react';
import { quickStats } from '../../../shared/constants/mockData';

const stats = [
  {
    label: 'Overall Progress',
    value: `${quickStats.overallProgress}%`,
    subtitle: `${quickStats.completedTopics} of ${quickStats.totalTopics} topics`,
    icon: TrendingUp,
    gradient: 'from-slate-400 to-slate-600',
    bgLight: 'bg-slate-100',
    bgDark: 'dark:bg-slate-500/10',
    iconColor: 'text-slate-600 dark:text-slate-400',
  },
  {
    label: 'Study Streak',
    value: `${quickStats.studyStreak} days`,
    subtitle: 'Keep it going! 🔥',
    icon: Flame,
    gradient: 'from-accent-400 to-accent-600',
    bgLight: 'bg-accent-50',
    bgDark: 'dark:bg-accent-500/10',
    iconColor: 'text-accent-600 dark:text-accent-400',
  },
  {
    label: 'Hours Studied',
    value: `${quickStats.hoursStudied}h`,
    subtitle: 'This semester',
    icon: CheckCircle2,
    gradient: 'from-stone-400 to-stone-600',
    bgLight: 'bg-stone-100',
    bgDark: 'dark:bg-stone-500/10',
    iconColor: 'text-stone-600 dark:text-stone-400',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function QuickStats() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={item}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="group relative bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl p-6
              border-2 border-white dark:border-white/[0.06]
              shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(203,142,65,0.12)] dark:hover:shadow-none
              transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${stat.bgLight} ${stat.bgDark} transition-colors`}>
                <Icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>

            <p className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {stat.value}
            </p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              {stat.label}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {stat.subtitle}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
