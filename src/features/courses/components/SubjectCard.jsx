import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import ProgressBar from '../../../shared/components/ProgressBar';

const difficultyConfig = {
  Easy: { color: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20' },
  Medium: { color: 'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20' },
  Hard: { color: 'bg-red-100 dark:bg-red-500/15 text-red-700 dark:text-red-400 border-red-200 dark:border-red-500/20' },
};

export default function SubjectCard({ subject, index = 0 }) {
  const navigate = useNavigate();
  const diffStyle = difficultyConfig[subject.difficulty] || difficultyConfig.Medium;

  // Show AI recommendation tag for hard subjects with low progress
  const showAITag = subject.difficulty === 'Hard' && subject.progress < 50;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl overflow-hidden
        border-2 border-white dark:border-white/[0.06]
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(203,142,65,0.12)] dark:hover:shadow-none
        transition-all duration-300"
    >
      {/* Gradient accent top */}
      <div className={`h-1 w-full bg-gradient-to-r ${subject.color}`} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
              {subject.code}
            </p>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
              {subject.name}
            </h3>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full
            bg-gradient-to-r ${subject.color} text-white`}>
            {subject.progress}%
          </span>
        </div>

        {/* Tags row */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${diffStyle.color}`}>
            {subject.difficulty}
          </span>
          {showAITag && (
            <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full
              bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400
              border border-violet-200 dark:border-violet-500/20">
              <Sparkles className="w-2.5 h-2.5" />
              AI Focus
            </span>
          )}
        </div>

        {/* Progress */}
        <div className="mb-4">
          <ProgressBar value={subject.progress} gradient={subject.color} size="sm" />
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            {subject.completedTopics} of {subject.totalTopics} topics completed
          </p>
        </div>

        {/* Action */}
        <button
          onClick={() => navigate(`/courses/${subject.id}`)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
            text-sm font-semibold text-white
            gradient-accent shadow-md shadow-accent-500/20
            hover:shadow-lg hover:shadow-accent-500/30
            group-hover:gap-3 transition-all duration-200"
        >
          <span>Start Learning</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
