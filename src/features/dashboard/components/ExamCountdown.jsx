import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, CalendarClock, Settings2 } from 'lucide-react';
import { useUser } from '../../../app/providers/UserProvider';

function TimeUnit({ value, label }) {
  const display = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-surface-900/80 dark:bg-white/[0.04]
          border border-white/[0.08] dark:border-white/[0.06]
          flex items-center justify-center shadow-lg
          backdrop-blur-sm overflow-hidden">
          {/* Subtle divider line */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.06]" />
          {/* Glow behind digit */}
          <div className="absolute inset-0 bg-gradient-to-b from-accent-500/5 to-transparent pointer-events-none" />
          <motion.span
            key={value}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="text-3xl sm:text-4xl font-black text-white tracking-tighter tabular-nums"
          >
            {display}
          </motion.span>
        </div>
      </div>
      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-2">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <div className="flex flex-col items-center gap-2 pt-2">
      <motion.div
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="w-1.5 h-1.5 rounded-full bg-accent-400"
      />
      <motion.div
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="w-1.5 h-1.5 rounded-full bg-accent-400"
      />
    </div>
  );
}

export default function ExamCountdown() {
  const { preferences, setExamDate } = useUser();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Default exam date: 30 days from now if not set
  const examDate = preferences.examDate
    ? new Date(preferences.examDate)
    : (() => {
        const d = new Date();
        d.setDate(d.getDate() + 30);
        return d;
      })();

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const diff = examDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [examDate]);

  const handleDateChange = (e) => {
    setExamDate(e.target.value);
    setShowDatePicker(false);
  };

  const formattedDate = examDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative overflow-hidden rounded-3xl bg-surface-900 border border-white/[0.05] shadow-2xl p-6 sm:p-8"
    >
      {/* Background glows */}
      <div className="absolute top-0 left-1/2 w-[400px] h-[400px] bg-accent-500/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-accent-700/8 rounded-full translate-y-1/3 translate-x-1/4 blur-[80px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(203,142,65,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-500/15 border border-accent-500/20">
              <Clock className="w-5 h-5 text-accent-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Exam Countdown</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <CalendarClock className="w-3 h-3" />
                {formattedDate}
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-400
                hover:text-white hover:bg-white/[0.08] transition-all"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            {showDatePicker && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute right-0 top-full mt-2 z-20"
              >
                <input
                  type="date"
                  onChange={handleDateChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="px-4 py-2.5 rounded-xl bg-surface-800 border border-white/[0.1]
                    text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-500/40
                    shadow-2xl"
                />
              </motion.div>
            )}
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <TimeUnit value={timeLeft.days} label="Days" />
          <Separator />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <Separator />
          <TimeUnit value={timeLeft.minutes} label="Mins" />
          <Separator />
          <TimeUnit value={timeLeft.seconds} label="Secs" />
        </div>

        {/* Motivational line */}
        <p className="text-center text-sm text-slate-400 mt-6">
          {timeLeft.days > 14
            ? '📚 Plenty of time — stay consistent and you\'ll ace it!'
            : timeLeft.days > 7
              ? '⚡ One more week push — focus on high-priority topics!'
              : timeLeft.days > 0
                ? '🔥 Final stretch — revise key concepts and stay confident!'
                : '🎯 Exam day is here — you\'ve got this!'}
        </p>
      </div>
    </motion.div>
  );
}
