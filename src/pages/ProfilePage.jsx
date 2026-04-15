import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { User, Mail, GraduationCap, Calendar, Bell, Shield, Palette, LogOut, Edit2, Loader2, Check, Heart, Sparkles } from 'lucide-react';
import { useTheme } from '../app/providers/ThemeProvider';
import { useUser } from '../app/providers/UserProvider';
import { availableInterests } from '../shared/constants/mockData';

const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const semesterOptions = ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { user, setUser, preferences, toggleInterest } = useUser();
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState(user);

  const handleEditStart = () => {
    setEditData(user);
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setUser(editData);
      setIsSaving(false);
      setIsEditing(false);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 max-w-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent-100 dark:bg-accent-500/10">
            <User className="w-5 h-5 text-accent-600 dark:text-accent-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Profile
          </h1>
        </div>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm overflow-hidden"
      >
        {/* Banner */}
        <div className="h-24 gradient-accent relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="px-6 pb-6 relative z-10">
          {/* Avatar and Edit Button */}
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="w-20 h-20 rounded-2xl relative gradient-accent flex items-center justify-center
              text-2xl font-extrabold text-white ring-4 ring-white dark:ring-surface-800 shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-white/10"></div>
              <span className="relative z-10 drop-shadow-md">{user.initials}</span>
            </div>
            
            <button 
              onClick={() => isEditing ? setIsEditing(false) : handleEditStart()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold
                bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200
                hover:bg-slate-200 dark:hover:bg-white/[0.08] transition-colors border border-slate-200 dark:border-white/[0.04] shadow-sm"
            >
              {isEditing ? (
                <>Cancel</>
              ) : (
                <><Edit2 className="w-3.5 h-3.5" /> Edit Profile</>
              )}
            </button>
          </div>

          {isEditing ? (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4 pt-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} 
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-surface-900 focus:ring-2 focus:ring-accent-500/50 outline-none text-sm transition-all text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</label>
                  <input type="email" value={editData.email} onChange={e => setEditData({...editData, email: e.target.value})} 
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-surface-900 focus:ring-2 focus:ring-accent-500/50 outline-none text-sm transition-all text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Program</label>
                  <input type="text" value={editData.program} onChange={e => setEditData({...editData, program: e.target.value})} 
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-surface-900 focus:ring-2 focus:ring-accent-500/50 outline-none text-sm transition-all text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Year</label>
                  <select value={editData.year} onChange={e => setEditData({...editData, year: e.target.value})}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-surface-900 focus:ring-2 focus:ring-accent-500/50 outline-none text-sm transition-all text-slate-900 dark:text-white">
                    {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Semester</label>
                  <select value={editData.semester} onChange={e => setEditData({...editData, semester: e.target.value})}
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-surface-900 focus:ring-2 focus:ring-accent-500/50 outline-none text-sm transition-all text-slate-900 dark:text-white">
                    {semesterOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl gradient-accent text-white font-semibold text-sm shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30 transition-all disabled:opacity-75"
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <><Check className="w-4 h-4" /> Save Changes</>
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{user.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{user.email}</p>

              <div className="flex flex-wrap gap-3 mt-4">
                <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full
                  bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400 border border-accent-100 dark:border-accent-500/20">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {user.program}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full
                  bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/[0.06]">
                  <Calendar className="w-3.5 h-3.5" />
                  {user.year} — {user.semester}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Interests Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-500/10">
            <Heart className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Your Interests</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Select subjects you're passionate about for personalized recommendations
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {availableInterests.map((interest) => {
            const isSelected = preferences.interests.includes(interest);
            return (
              <motion.button
                key={interest}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleInterest(interest)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium
                  border transition-all duration-200
                  ${isSelected
                    ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-700 dark:text-accent-400 border-accent-300 dark:border-accent-500/25 shadow-sm'
                    : 'bg-slate-50 dark:bg-white/[0.02] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
              >
                {isSelected && <Sparkles className="w-3 h-3" />}
                {interest}
              </motion.button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-4">
          ✨ Selected: {preferences.interests.length} interests — AI will tailor recommendations based on your choices
        </p>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] shadow-sm"
      >
        <div className="px-6 py-4 border-b border-slate-100 dark:border-white/[0.06]">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Settings</h3>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-white/[0.06]">
          {/* Theme */}
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-slate-400 dark:text-slate-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Appearance</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{isDark ? 'Dark' : 'Light'} mode</p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200
                ${isDark ? 'bg-accent-500' : 'bg-slate-200'}`}
            >
              <motion.div
                layout
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
                style={{ left: isDark ? '26px' : '2px' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-slate-400 dark:text-slate-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Notifications</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">Push & email alerts</p>
              </div>
            </div>
            <div className="w-12 h-6 rounded-full bg-accent-500 relative cursor-pointer">
              <div className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white shadow-sm" />
            </div>
          </div>

          {/* Privacy */}
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-slate-400 dark:text-slate-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Privacy</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">Manage your data</p>
              </div>
            </div>
            <span className="text-xs font-medium text-accent-600 dark:text-accent-400 cursor-pointer hover:underline">
              Manage
            </span>
          </div>
        </div>
      </motion.div>

      {/* Logout */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => navigate('/login')}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
          bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400
          text-sm font-semibold hover:bg-red-100 dark:hover:bg-red-500/15
          border border-red-100 dark:border-red-500/15 transition-colors duration-200"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </motion.button>
    </motion.div>
  );
}
