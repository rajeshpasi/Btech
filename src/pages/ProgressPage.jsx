import { motion } from 'framer-motion';
import { BarChart3, Flame, Trophy, Target } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { weeklyProgress, monthlyProgress, quickStats, badges } from '../shared/constants/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-surface-800 border border-slate-100 dark:border-white/[0.08]
        rounded-xl shadow-lg px-4 py-3 text-sm">
        <p className="font-bold text-slate-900 dark:text-white">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-slate-500 dark:text-slate-400">
            {entry.name}: <span className="font-semibold text-slate-700 dark:text-slate-200">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProgressPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-500/10">
          <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Progress Tracker
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track your learning journey and achievements
          </p>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Overall', value: `${quickStats.overallProgress}%`, icon: Target, color: 'text-accent-500', bg: 'bg-accent-50 dark:bg-accent-500/10' },
          { label: 'Streak', value: `${quickStats.studyStreak} 🔥`, icon: Flame, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
          { label: 'Topics Done', value: quickStats.completedTopics, icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
          { label: 'Hours', value: `${quickStats.hoursStudied}h`, icon: BarChart3, color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-500/10' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-surface-800 rounded-2xl p-4
                border border-slate-100 dark:border-white/[0.06] shadow-sm"
            >
              <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6"
        >
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-5">Monthly Progress</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyProgress}>
              <defs>
                <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="progress" name="Progress %" stroke="#6366f1" strokeWidth={2.5}
                fill="url(#progressGrad)" dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Weekly Topics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6"
        >
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-5">This Week's Activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyProgress} barSize={24}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="topics" name="Topics" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Streak Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10
          dark:from-amber-500/[0.06] dark:via-orange-500/[0.06] dark:to-red-500/[0.06]
          border border-amber-200/50 dark:border-amber-500/15 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl"
          >
            🔥
          </motion.div>
          <div>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {quickStats.studyStreak} Day Streak!
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              You've been consistent for almost 2 weeks. Keep going to unlock the "Month Master" badge!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Badges / Achievements */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Achievements</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.06 }}
              className={`relative p-5 rounded-2xl text-center
                border transition-all duration-200
                ${badge.unlocked
                  ? 'bg-white dark:bg-surface-800 border-slate-100 dark:border-white/[0.06] shadow-sm hover:shadow-md'
                  : 'bg-slate-50 dark:bg-white/[0.02] border-slate-100 dark:border-white/[0.04] opacity-50'
                }`}
            >
              {!badge.unlocked && (
                <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider
                  text-slate-400 dark:text-slate-600 bg-slate-100 dark:bg-white/[0.06] px-2 py-0.5 rounded-full">
                  Locked
                </div>
              )}
              <div className="text-3xl mb-3">{badge.icon}</div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{badge.name}</h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
