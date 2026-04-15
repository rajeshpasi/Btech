import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MonitorPlay, Send, Bot, FileText, PlayCircle, 
  BookOpen, Sparkles, GripVertical, Maximize2, StickyNote,
  HelpCircle, Zap, Save
} from 'lucide-react';

const sampleNotes = `# Dynamic Programming — Study Notes

## Key Concepts
- **Overlapping Subproblems**: Problem can be broken into smaller repeating problems
- **Optimal Substructure**: Best solution built from optimal sub-solutions
- **Memoization**: Cache results to avoid recomputation

## Common Patterns
1. 0/1 Knapsack
2. Longest Common Subsequence (LCS)
3. Longest Increasing Subsequence (LIS)
4. Matrix Chain Multiplication
5. Fibonacci variants

## Important Formulas
- Knapsack: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])
- LCS: dp[i][j] = dp[i-1][j-1] + 1 (if match)
`;

const chatQuickActions = [
  { label: 'Explain this', icon: HelpCircle },
  { label: 'Summarize', icon: BookOpen },
  { label: 'Quiz me', icon: Zap },
];

export default function StudyRoomPage() {
  const [activeLeftTab, setActiveLeftTab] = useState('notes');
  const [notes, setNotes] = useState(sampleNotes);
  const [chatInput, setChatInput] = useState('');
  const [savedIndicator, setSavedIndicator] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      content: "👋 Welcome to your Study Room! I'm here to help while you study. Ask me anything about the topic you're working on.",
      time: 'Now',
    },
  ]);
  const chatEndRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSaveNotes = () => {
    setSavedIndicator(true);
    setTimeout(() => setSavedIndicator(false), 2000);
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        content: `Great question about "${text.trim()}"! Here's a quick explanation:\n\n**Key Points:**\n1. Start with the basics — make sure fundamentals are clear\n2. Practice with examples — theory alone isn't enough\n3. Connect concepts — relate it to other topics you know\n\nWould you like me to go deeper? 🎯`,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(chatInput);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl gradient-accent shadow-md shadow-accent-500/20">
            <MonitorPlay className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Study Room
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Notes, videos, and AI assistance — all in one place
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full
          bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            AI Active
          </span>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 min-h-[calc(100vh-14rem)]">
        
        {/* LEFT PANEL — Notes/Video (3 cols) */}
        <div className="lg:col-span-3 flex flex-col bg-white/70 backdrop-blur-xl dark:bg-surface-800
          rounded-2xl border-2 border-white dark:border-white/[0.06]
          shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">

          {/* Tab bar */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.06] px-4">
            <div className="flex gap-1 py-2">
              {[
                { id: 'notes', label: 'Notes', icon: StickyNote },
                { id: 'video', label: 'Video', icon: PlayCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeLeftTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveLeftTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                      ${isActive
                        ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.03]'
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Save button (notes tab) */}
            {activeLeftTab === 'notes' && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSaveNotes}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
                  bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400
                  hover:bg-accent-100 dark:hover:bg-accent-500/15 transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                {savedIndicator ? 'Saved ✓' : 'Save'}
              </motion.button>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 overflow-auto">
            {activeLeftTab === 'notes' ? (
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Start writing your study notes here..."
                className="w-full h-full min-h-[400px] resize-none bg-transparent
                  text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400
                  focus:outline-none leading-relaxed font-mono"
              />
            ) : (
              /* Video placeholder */
              <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                <div className="w-full max-w-lg aspect-video rounded-2xl bg-slate-100 dark:bg-white/[0.03]
                  border-2 border-dashed border-slate-200 dark:border-white/[0.08]
                  flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-accent-50 dark:bg-accent-500/10 flex items-center justify-center">
                    <PlayCircle className="w-8 h-8 text-accent-500" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      Video Lectures
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs">
                      Paste a YouTube URL or upload a video to watch while studying with AI assistance
                    </p>
                  </div>
                  <button className="px-5 py-2 rounded-xl gradient-accent text-white text-sm font-semibold
                    shadow-md shadow-accent-500/20 hover:shadow-lg transition-all">
                    Coming Soon
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL — AI Chat (2 cols) */}
        <div className="lg:col-span-2 flex flex-col bg-white/70 backdrop-blur-xl dark:bg-surface-800
          rounded-2xl border-2 border-white dark:border-white/[0.06]
          shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">

          {/* Chat header */}
          <div className="flex items-center justify-between px-4 py-3
            border-b border-slate-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg gradient-accent">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">AI Doubt Assistant</h3>
                <p className="text-[10px] text-emerald-500 font-medium flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </p>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-accent-400" />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px]">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed
                    ${msg.role === 'user'
                      ? 'bg-accent-500 text-white rounded-br-md'
                      : 'bg-slate-50 dark:bg-white/[0.04] border border-slate-100 dark:border-white/[0.06] text-slate-700 dark:text-slate-200 rounded-bl-md'
                    }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <p className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-white/60' : 'text-slate-400 dark:text-slate-500'}`}>
                    {msg.time}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-slate-50 dark:bg-white/[0.04]
                  border border-slate-100 dark:border-white/[0.06]">
                  <div className="flex gap-1">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay }}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick actions */}
          <div className="flex gap-1.5 px-4 py-2 overflow-x-auto">
            {chatQuickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.label)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                    bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.04]
                    text-[11px] font-medium text-slate-500 dark:text-slate-400
                    hover:text-accent-600 dark:hover:text-accent-400
                    hover:border-accent-200 dark:hover:border-accent-500/20
                    transition-all whitespace-nowrap"
                >
                  <Icon className="w-3 h-3" />
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* Input */}
          <div className="flex items-end gap-2 p-3 border-t border-slate-100 dark:border-white/[0.06]">
            <textarea
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a doubt..."
              rows={1}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03]
                border border-slate-200 dark:border-white/[0.06]
                text-sm text-slate-900 dark:text-white placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-400
                transition-all resize-none"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sendMessage(chatInput)}
              disabled={!chatInput.trim() || isTyping}
              className="p-2.5 rounded-xl gradient-accent text-white
                shadow-md shadow-accent-500/20 disabled:opacity-40 disabled:shadow-none
                transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
