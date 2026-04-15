import { motion } from 'framer-motion';
import { Map, Sparkles, CheckCircle2, Lock, ArrowRight, ChevronRight } from 'lucide-react';
import { learningPath } from '../shared/constants/mockData';

const statusConfig = {
  completed: {
    lineColor: 'bg-emerald-500',
    dotBg: 'bg-emerald-500',
    dotRing: 'ring-emerald-200 dark:ring-emerald-500/20',
    iconColor: 'text-white',
    cardBorder: 'border-emerald-200 dark:border-emerald-500/20',
    cardBg: 'bg-emerald-50/30 dark:bg-emerald-500/[0.03]',
    badge: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
    badgeLabel: 'Completed',
  },
  current: {
    lineColor: 'bg-accent-500',
    dotBg: 'gradient-accent',
    dotRing: 'ring-accent-200 dark:ring-accent-500/25',
    iconColor: 'text-white',
    cardBorder: 'border-accent-300 dark:border-accent-500/25',
    cardBg: 'bg-accent-50/30 dark:bg-accent-500/[0.04]',
    badge: 'bg-accent-100 dark:bg-accent-500/15 text-accent-700 dark:text-accent-400',
    badgeLabel: 'In Progress',
  },
  locked: {
    lineColor: 'bg-slate-200 dark:bg-white/[0.06]',
    dotBg: 'bg-slate-200 dark:bg-white/[0.08]',
    dotRing: 'ring-slate-100 dark:ring-white/[0.04]',
    iconColor: 'text-slate-400 dark:text-slate-600',
    cardBorder: 'border-slate-100 dark:border-white/[0.04]',
    cardBg: 'bg-slate-50/30 dark:bg-white/[0.01]',
    badge: 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-500',
    badgeLabel: 'Locked',
  },
};

export default function LearningPathPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl gradient-accent shadow-md shadow-accent-500/20">
          <Map className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learning Path
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your personalized roadmap to exam success
          </p>
        </div>
      </div>

      {/* Progress summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-xl dark:bg-surface-800
          border-2 border-white dark:border-white/[0.06] shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      >
        <div className="flex -space-x-1">
          {learningPath.map((step) => (
            <div
              key={step.id}
              className={`w-6 h-6 rounded-full border-2 border-white dark:border-surface-800 flex items-center justify-center text-[10px]
                ${step.status === 'completed' ? 'bg-emerald-500 text-white' :
                  step.status === 'current' ? 'gradient-accent text-white' :
                  'bg-slate-200 dark:bg-white/[0.08] text-slate-400'}`}
            >
              {step.status === 'completed' ? '✓' : step.step}
            </div>
          ))}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Step {learningPath.findIndex(s => s.status === 'current') + 1} of {learningPath.length}
            </span>
            <span className="text-xs font-bold text-accent-600 dark:text-accent-400">
              {Math.round((learningPath.filter(s => s.status === 'completed').length / learningPath.length) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(learningPath.filter(s => s.status === 'completed').length / learningPath.length) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
              className="h-full rounded-full gradient-accent"
            />
          </div>
        </div>
      </motion.div>

      {/* Stepper Timeline */}
      <div className="relative">
        {learningPath.map((step, i) => {
          const config = statusConfig[step.status];
          const isLast = i === learningPath.length - 1;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="flex gap-5 sm:gap-8"
            >
              {/* Timeline column */}
              <div className="flex flex-col items-center">
                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 300 }}
                  className={`relative w-12 h-12 rounded-2xl ${config.dotBg} ring-4 ${config.dotRing}
                    flex items-center justify-center shadow-lg z-10 shrink-0`}
                >
                  {step.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : step.status === 'locked' ? (
                    <Lock className="w-4 h-4 text-slate-400 dark:text-slate-600" />
                  ) : (
                    <span className="text-lg">{step.icon}</span>
                  )}

                  {/* Pulse ring for current */}
                  {step.status === 'current' && (
                    <motion.div
                      animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-2xl gradient-accent"
                    />
                  )}
                </motion.div>

                {/* Connecting line */}
                {!isLast && (
                  <div className={`w-0.5 flex-1 min-h-[2rem] ${config.lineColor} transition-colors`} />
                )}
              </div>

              {/* Card */}
              <div className={`flex-1 mb-6 p-5 rounded-2xl border ${config.cardBorder} ${config.cardBg}
                transition-all duration-300 ${step.status !== 'locked' ? 'hover:shadow-md' : 'opacity-60'}`}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-2xl">{step.icon}</span>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        Step {step.step}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${config.badge}`}>
                    {config.badgeLabel}
                  </span>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {step.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full
                        bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400
                        border border-slate-200 dark:border-white/[0.04]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* AI Tag */}
                {step.aiTag && (
                  <div className="flex items-center gap-1.5 mt-3">
                    <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                    <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider">
                      {step.aiTag}
                    </span>
                  </div>
                )}

                {/* Action button for current */}
                {step.status === 'current' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl
                      gradient-accent text-white font-semibold text-sm
                      shadow-lg shadow-accent-500/25 hover:shadow-xl transition-all"
                  >
                    <span>Continue Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
