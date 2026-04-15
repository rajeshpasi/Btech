import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Calendar, Lightbulb, FileText, ClipboardList, ArrowRight, Sparkles } from 'lucide-react';
import { revisionPlan } from '../shared/constants/mockData';

export default function SmartRevisionPage() {
  const [examDays, setExamDays] = useState('');
  const [showPlan, setShowPlan] = useState(false);

  const handleGenerate = () => {
    if (examDays && parseInt(examDays) > 0) {
      setShowPlan(true);
    }
  };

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
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Smart Revision
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            AI-powered revision plan tailored to your schedule
          </p>
        </div>
      </div>

      {/* Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="relative overflow-hidden bg-white dark:bg-surface-800 rounded-2xl
          border border-slate-100 dark:border-white/[0.06]
          shadow-sm p-8"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-accent-500/5 dark:bg-accent-500/[0.03] rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end gap-5">
          <div className="flex-1">
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
              <Calendar className="w-4 h-4 text-accent-500" />
              How many days until your exam?
            </label>
            <input
              type="number"
              min="1"
              max="90"
              value={examDays}
              onChange={e => setExamDays(e.target.value)}
              placeholder="e.g., 7"
              className="w-full sm:w-48 px-5 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04]
                border border-slate-200 dark:border-white/[0.08]
                text-lg font-bold text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600
                focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-400
                transition-all duration-200"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleGenerate}
            disabled={!examDays || parseInt(examDays) <= 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl
              gradient-accent text-white font-semibold text-sm
              shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30
              disabled:opacity-40 disabled:shadow-none
              transition-all duration-200"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Plan</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Generated Plan */}
      <AnimatePresence>
        {showPlan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Important Topics */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6">
              <div className="flex items-center gap-2 mb-5">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Important Topics</h2>
              </div>
              <div className="space-y-3">
                {revisionPlan.importantTopics.map((topic, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-xl
                      bg-amber-50/50 dark:bg-amber-500/5
                      border border-amber-100 dark:border-amber-500/10"
                  >
                    <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center
                      text-xs font-bold text-amber-600 dark:text-amber-400">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{topic}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Notes */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6">
              <div className="flex items-center gap-2 mb-5">
                <FileText className="w-5 h-5 text-accent-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Notes</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {revisionPlan.quickNotes.map((note, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03]
                      border border-slate-100 dark:border-white/[0.04]"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{note.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{note.content}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Daily Plan */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6">
              <div className="flex items-center gap-2 mb-5">
                <ClipboardList className="w-5 h-5 text-emerald-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {examDays}-Day Study Plan
                </h2>
              </div>
              <div className="space-y-4">
                {revisionPlan.dailyPlan.map((day, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex gap-5"
                  >
                    {/* Day indicator */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center
                        text-sm font-bold text-white shadow-md shadow-accent-500/20">
                        D{day.day}
                      </div>
                      {i < revisionPlan.dailyPlan.length - 1 && (
                        <div className="w-px h-full bg-accent-200 dark:bg-accent-500/20 mt-2" />
                      )}
                    </div>

                    {/* Tasks */}
                    <div className="flex-1 pb-6">
                      <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">Day {day.day}</p>
                      <div className="space-y-2">
                        {day.tasks.map((task, j) => (
                          <div key={j} className="flex items-start gap-2">
                            <ArrowRight className="w-3.5 h-3.5 text-accent-400 mt-0.5 shrink-0" />
                            <span className="text-sm text-slate-600 dark:text-slate-300">{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
