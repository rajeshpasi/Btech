import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';
import { useUser } from '../../../app/providers/UserProvider';

export default function WelcomeHero() {
  const { user } = useUser();
  const today = new Date();
  const greeting = today.getHours() < 12 ? 'Good Morning' : today.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl bg-surface-900 border border-white/[0.05] shadow-2xl p-8 sm:p-10"
    >
      {/* Decorative elements - Premium Gold Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-500/15 rounded-full -translate-y-1/2 translate-x-1/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-700/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-[80px] pointer-events-none" />
      
      {/* Texture overlay for luxury feel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-accent-400" />
          <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">{dateStr}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
          {greeting}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-600">{user.name.split(' ')[0]}</span> 👋
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
          Ready to continue your elite learning journey? You've been doing great — keep up the momentum!
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 shadow-sm backdrop-blur-md rounded-full px-5 py-2.5">
            <Sparkles className="w-4 h-4 text-accent-400" />
            <span className="text-sm font-semibold text-slate-200">{user.program}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 shadow-sm backdrop-blur-md rounded-full px-5 py-2.5">
            <span className="text-sm font-semibold text-slate-200">{user.semester}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
