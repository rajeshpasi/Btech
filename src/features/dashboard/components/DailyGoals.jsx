import { motion } from 'framer-motion';
import { ListChecks, CheckCircle2, Circle, Flame } from 'lucide-react';
import { useUser } from '../../../app/providers/UserProvider';
import { dailyGoals } from '../../../shared/constants/mockData';

const priorityConfig = {
  high: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: 'High' },
  medium: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: 'Med' },
  low: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', label: 'Low' },
};

export default function DailyGoals() {
  const { preferences, toggleDailyGoal } = useUser();
  const doneIds = preferences.dailyGoalsDone || [];
  const doneCount = doneIds.length;
  const totalCount = dailyGoals.length;
  const progressPercent = Math.round((doneCount / totalCount) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl
        border-2 border-white dark:border-white/[0.06]
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-accent-50 dark:bg-accent-500/10">
            <ListChecks className="w-5 h-5 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Today's Goals</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              {doneCount} of {totalCount} completed
            </p>
          </div>
        </div>

        {/* Circular mini-progress */}
        <div className="relative w-12 h-12">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" strokeWidth="3"
              className="stroke-slate-100 dark:stroke-white/[0.06]" />
            <motion.circle
              cx="24" cy="24" r="20" fill="none" strokeWidth="3"
              strokeLinecap="round"
              className="stroke-accent-500"
              initial={{ strokeDasharray: '126', strokeDashoffset: '126' }}
              animate={{ strokeDashoffset: 126 - (126 * progressPercent) / 100 }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200">
            {progressPercent}%
          </span>
        </div>
      </div>

      {/* Goals list */}
      <div className="space-y-2.5">
        {dailyGoals.map((goal, i) => {
          const isDone = doneIds.includes(goal.id);
          const priority = priorityConfig[goal.priority];

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              onClick={() => toggleDailyGoal(goal.id)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200
                border ${isDone
                  ? 'bg-emerald-50/50 dark:bg-emerald-500/5 border-emerald-100 dark:border-emerald-500/10'
                  : 'bg-slate-50/50 dark:bg-white/[0.02] border-slate-100 dark:border-white/[0.04] hover:bg-slate-100/50 dark:hover:bg-white/[0.04]'
                }`}
            >
              {/* Checkbox */}
              <motion.div whileTap={{ scale: 0.85 }}>
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 shrink-0" />
                )}
              </motion.div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition-all duration-200 ${isDone
                  ? 'line-through text-slate-400 dark:text-slate-500'
                  : 'text-slate-700 dark:text-slate-200'
                }`}>
                  {goal.text}
                </p>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${priority.bg} ${priority.color} ${priority.border} border`}>
                  {priority.label}
                </span>
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/[0.04] px-2 py-0.5 rounded-full">
                  {goal.subject}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Streak indicator */}
      {doneCount === totalCount && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400"
        >
          <Flame className="w-4 h-4" />
          All goals completed! Streak extended 🔥
        </motion.div>
      )}
    </motion.div>
  );
}
