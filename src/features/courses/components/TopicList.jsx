import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star } from 'lucide-react';

export default function TopicList({ topics: initialTopics = [] }) {
  const [topics, setTopics] = useState(initialTopics);

  const toggleTopic = (id) => {
    setTopics(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  return (
    <div className="space-y-2">
      <AnimatePresence>
        {topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            className={`group flex items-center gap-4 p-4 rounded-xl
              border transition-all duration-200 cursor-pointer
              ${topic.completed
                ? 'bg-emerald-50/50 dark:bg-emerald-500/5 border-emerald-200/50 dark:border-emerald-500/10'
                : 'bg-white dark:bg-surface-800 border-slate-100 dark:border-white/[0.06] hover:border-accent-200 dark:hover:border-accent-500/20'
              }`}
            onClick={() => toggleTopic(topic.id)}
          >
            {/* Checkbox */}
            <motion.div
              whileTap={{ scale: 0.85 }}
              className={`w-5 h-5 rounded-md flex items-center justify-center
                border-2 transition-all duration-200 shrink-0
                ${topic.completed
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'border-slate-300 dark:border-slate-600 group-hover:border-accent-400'
                }`}
            >
              {topic.completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                >
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </motion.div>
              )}
            </motion.div>

            {/* Topic name */}
            <span className={`flex-1 text-sm font-medium transition-colors duration-200
              ${topic.completed
                ? 'text-slate-400 dark:text-slate-500 line-through'
                : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {topic.name}
            </span>

            {/* Important badge */}
            {topic.important && (
              <Star className={`w-4 h-4 shrink-0 transition-colors duration-200
                ${topic.completed
                  ? 'text-slate-300 dark:text-slate-600'
                  : 'text-amber-400 fill-amber-400'
                }`}
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
