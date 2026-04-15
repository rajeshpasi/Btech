import { motion } from 'framer-motion';
import { PieChart, TrendingUp } from 'lucide-react';
import { subjects, quickStats } from '../../../shared/constants/mockData';
import ProgressBar from '../../../shared/components/ProgressBar';

export default function ProgressOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl
        border-2 border-white dark:border-white/[0.06]
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-500/10">
          <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Syllabus Progress</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            {quickStats.completedTopics} of {quickStats.totalTopics} topics completed
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Radial Progress */}
        <div className="relative w-36 h-36 shrink-0">
          <svg className="w-36 h-36 -rotate-90" viewBox="0 0 144 144">
            {/* Background circle */}
            <circle cx="72" cy="72" r="60" fill="none" strokeWidth="10"
              className="stroke-slate-100 dark:stroke-white/[0.06]" />
            {/* Progress circle */}
            <motion.circle
              cx="72" cy="72" r="60" fill="none" strokeWidth="10"
              strokeLinecap="round"
              className="stroke-accent-500"
              initial={{ strokeDasharray: '377', strokeDashoffset: '377' }}
              animate={{ strokeDashoffset: 377 - (377 * quickStats.overallProgress) / 100 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            />
            {/* Inner decorative ring */}
            <circle cx="72" cy="72" r="50" fill="none" strokeWidth="1"
              className="stroke-slate-100 dark:stroke-white/[0.04]" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-3xl font-black text-slate-900 dark:text-white"
            >
              {quickStats.overallProgress}%
            </motion.span>
            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Complete
            </span>
          </div>
        </div>

        {/* Per-subject bars */}
        <div className="flex-1 w-full space-y-4">
          {subjects.slice(0, 6).map((subject, i) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[60%]">
                  {subject.name}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {subject.progress}%
                </span>
              </div>
              <ProgressBar value={subject.progress} gradient={subject.color} size="sm" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
