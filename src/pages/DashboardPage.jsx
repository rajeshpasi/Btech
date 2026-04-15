import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { Brain, ArrowRight } from 'lucide-react';
import WelcomeHero from '../features/dashboard/components/WelcomeHero';
import QuickStats from '../features/dashboard/components/QuickStats';
import ExamCountdown from '../features/dashboard/components/ExamCountdown';
import DailyGoals from '../features/dashboard/components/DailyGoals';
import AIRecommendations from '../features/dashboard/components/AIRecommendations';
import ProgressOverview from '../features/dashboard/components/ProgressOverview';
import CourseCards from '../features/dashboard/components/CourseCards';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <WelcomeHero />
      <QuickStats />
      <ExamCountdown />

      {/* Daily Goals + Progress side by side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DailyGoals />
        <ProgressOverview />
      </div>

      <AIRecommendations />

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative overflow-hidden rounded-3xl
          bg-surface-900 border border-white/[0.05] shadow-2xl p-6 sm:p-8"
      >
        {/* Glows */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/15 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-600/10 rounded-full blur-[60px] pointer-events-none translate-y-1/2 -translate-x-1/2" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl gradient-accent shadow-lg shadow-accent-500/25">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Smart Revision
              </h3>
              <p className="text-sm text-slate-400 mt-0.5">
                AI-generated study plan tailored to your exam schedule
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/smart-revision')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl
              gradient-accent text-white font-semibold text-sm
              shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30
              transition-shadow duration-300"
            style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}
          >
            <span>Start Smart Revision</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      <CourseCards />
    </motion.div>
  );
}
