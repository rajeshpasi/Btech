import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { programs } from '../../../shared/constants/mockData';

export default function CourseCards() {
  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Your Programs
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Select a program to explore courses
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {programs.map((program, index) => (
          <motion.div
            key={program.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 + index * 0.12 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => navigate('/courses')}
            className="group relative cursor-pointer overflow-hidden rounded-2xl
              bg-white/70 backdrop-blur-xl dark:bg-surface-800 border-2 border-white dark:border-white/[0.06]
              shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(203,142,65,0.12)] dark:hover:shadow-none
              transition-all duration-300"
          >
            {/* Gradient accent top bar */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${program.gradient}`} />

            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{program.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {program.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {program.subtitle}
                  </p>
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-2 leading-relaxed">
                    {program.description}
                  </p>

                  {/* Year pills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {program.years.map((year) => (
                      <span
                        key={year}
                        className="text-xs font-medium px-3 py-1 rounded-full
                          bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400
                          transition-colors"
                      >
                        {year}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-accent-600 dark:text-accent-400
                group-hover:gap-3 transition-all duration-200">
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
