import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

export default function SignupPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock signup delay
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-surface-950 text-white selection:bg-accent-500/30">
      
      {/* Left Side - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-surface-900 border-r border-white/[0.05]">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,var(--color-accent-900)_0%,transparent_50%)] opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-accent-500/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg p-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl gradient-accent shadow-lg shadow-accent-500/20 flex items-center justify-center mb-8">
              <div className="w-8 h-8 rounded-lg border-2 border-white/50 border-t-white rotate-45"></div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
              Join the <span className="gradient-text">Elite.</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-md">
              Create an account to track your progress, access AI-powered tools, and elevate your learning experience.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex-1 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative overflow-y-auto min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,var(--color-accent-950)_0%,transparent_50%)] opacity-40"></div>
        
        <div className="w-full max-w-md relative z-10 py-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-8 mt-8">
              <div className="w-6 h-6 rounded-md border-2 border-white/50 border-t-white rotate-45"></div>
            </div>

            <h2 className="text-3xl font-bold mb-2">Create Account</h2>
            <p className="text-slate-400 mb-8">Start your intelligent learning journey today.</p>

            <form onSubmit={handleSignup} className="space-y-4">
              
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-surface-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all outline-none text-white placeholder-slate-500"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-surface-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all outline-none text-white placeholder-slate-500"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-surface-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all outline-none text-white placeholder-slate-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-surface-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all outline-none text-white placeholder-slate-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative group overflow-hidden rounded-xl gradient-accent p-[1px] mt-6"
              >
                <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-300"></div>
                <div className="relative bg-surface-950 px-6 py-3.5 rounded-[11px] transition-all duration-300 group-hover:bg-opacity-0">
                  <span className="flex items-center justify-center gap-2 font-semibold text-white">
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Create Account <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </span>
                </div>
              </button>
            </form>

            {/* Footer */}
            <p className="mt-8 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-accent-500 hover:text-accent-400 transition-colors">
                Sign in instead
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
