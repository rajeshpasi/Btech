import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, gradient = 'from-accent-500 to-violet-500', size = 'md', showLabel = false }) {
  const heightMap = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Progress</span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{value}%</span>
        </div>
      )}
      <div className={`w-full ${heightMap[size]} bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        />
      </div>
    </div>
  );
}
