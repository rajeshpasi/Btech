import { motion } from 'framer-motion';
import { BookOpen, Search, Filter, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import SubjectCard from '../features/courses/components/SubjectCard';
import { subjects } from '../shared/constants/mockData';

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
const years = ['All Years', '1st Year', '2nd Year', '3rd Year', '4th Year'];
const semesters = ['All Semesters', '1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'];

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [year, setYear] = useState('All Years');
  const [semester, setSemester] = useState('All Semesters');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = subjects.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.code.toLowerCase().includes(search.toLowerCase());
    const matchDifficulty = difficulty === 'All' || s.difficulty === difficulty;
    const matchYear = year === 'All Years' || s.year === year;
    const matchSemester = semester === 'All Semesters' || s.semester === semester;
    return matchSearch && matchDifficulty && matchYear && matchSemester;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-accent-100 dark:bg-accent-500/10">
              <BookOpen className="w-5 h-5 text-accent-600 dark:text-accent-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Smart Resource Library
            </h1>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 pl-[3.25rem]">
            B.Tech CSE • {filtered.length} Subject{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search subjects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-surface-800
                border border-slate-200 dark:border-white/[0.08]
                text-sm text-slate-900 dark:text-white placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-400
                transition-all duration-200 w-full sm:w-64"
            />
          </div>

          {/* Filter toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl border transition-all
              ${showFilters
                ? 'bg-accent-50 dark:bg-accent-500/10 border-accent-200 dark:border-accent-500/20 text-accent-600 dark:text-accent-400'
                : 'bg-white dark:bg-surface-800 border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white/70 backdrop-blur-xl dark:bg-surface-800 rounded-2xl
            border-2 border-white dark:border-white/[0.06]
            shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">Filters</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Difficulty */}
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                Difficulty
              </label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border
                      ${difficulty === d
                        ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400 border-accent-200 dark:border-accent-500/20'
                        : 'bg-slate-50 dark:bg-white/[0.03] text-slate-500 dark:text-slate-400 border-slate-100 dark:border-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                      }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Year */}
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03]
                  border border-slate-200 dark:border-white/[0.06]
                  text-sm text-slate-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-accent-500/30"
              >
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03]
                  border border-slate-200 dark:border-white/[0.06]
                  text-sm text-slate-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-accent-500/30"
              >
                {semesters.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>
      )}

      {/* Subject Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((subject, i) => (
          <SubjectCard key={subject.id} subject={subject} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-400 dark:text-slate-500 text-sm">No subjects found matching your filters</p>
          <button
            onClick={() => { setSearch(''); setDifficulty('All'); setYear('All Years'); setSemester('All Semesters'); }}
            className="mt-3 text-sm font-semibold text-accent-600 dark:text-accent-400 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </motion.div>
  );
}
