import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';
import { aiRecommendations } from '../../../shared/constants/mockData';

const difficultyColorMap = {
  Easy: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Hard: 'bg-red-500/10 text-red-500 border-red-500/20',
  Mixed: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
};

export default function AIRecommendations() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="space-y-5"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-violet-100 dark:bg-violet-500/10">
            <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              AI Recommendations
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Personalized suggestions based on your progress
            </p>
          </div>
        </div>

        {/* Powered by AI badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full
          bg-gradient-to-r from-violet-500/10 to-accent-500/10
          border border-violet-500/20 dark:border-violet-500/15">
          <Zap className="w-3 h-3 text-violet-500" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Powered by AI
          </span>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiRecommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl p-5
              border-2 border-white dark:border-white/[0.06]
              shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(203,142,65,0.12)] dark:hover:shadow-none
              transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Subtle corner glow */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-accent-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Icon */}
            <div className="text-3xl mb-3">{rec.icon}</div>

            {/* Tags */}
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${difficultyColorMap[rec.difficulty]}`}>
                {rec.difficulty}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/[0.04] px-2 py-0.5 rounded-full">
                {rec.subject}
              </span>
            </div>

            {/* Content */}
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
              {rec.title}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed mb-4 line-clamp-2">
              {rec.description}
            </p>

            {/* Action */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-accent-600 dark:text-accent-400
              group-hover:gap-2.5 transition-all duration-200">
              <span>{rec.action}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
