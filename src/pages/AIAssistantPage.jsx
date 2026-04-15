import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, BookOpen, HelpCircle, Zap } from 'lucide-react';
import ChatBubble from '../features/ai-assistant/components/ChatBubble';
import { chatMessages as initialMessages } from '../shared/constants/mockData';

const quickActions = [
  { label: 'Summarize Notes', icon: BookOpen, color: 'from-indigo-500 to-violet-500' },
  { label: 'Generate Quiz', icon: Zap, color: 'from-amber-500 to-orange-500' },
  { label: 'Explain Simply', icon: HelpCircle, color: 'from-emerald-500 to-teal-500' },
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        content: generateResponse(text.trim()),
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-[calc(100vh-5rem)] lg:h-[calc(100vh-6rem)]"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-5 border-b border-slate-100 dark:border-white/[0.06]">
        <div className="p-2.5 rounded-xl gradient-accent shadow-md shadow-accent-500/20">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Study Assistant
          </h1>
          <p className="text-xs text-emerald-500 font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Online — Ready to help
          </p>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto py-6 space-y-5 px-1">
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}

        {/* Loading shimmer */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <div className="w-6 h-6 rounded-full gradient-accent flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold text-white">AI</span>
            </div>
            <div className="bg-white dark:bg-surface-800 border border-slate-100 dark:border-white/[0.06]
              rounded-2xl rounded-bl-md px-5 py-4 space-y-2.5 w-64">
              <div className="h-3 bg-slate-100 dark:bg-white/[0.06] rounded-full shimmer w-full" />
              <div className="h-3 bg-slate-100 dark:bg-white/[0.06] rounded-full shimmer w-4/5" />
              <div className="h-3 bg-slate-100 dark:bg-white/[0.06] rounded-full shimmer w-3/5" />
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick actions */}
      <div className="flex gap-2 pb-3 overflow-x-auto">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => sendMessage(action.label)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl
                bg-white dark:bg-surface-800 border border-slate-100 dark:border-white/[0.06]
                text-sm font-medium text-slate-600 dark:text-slate-300
                hover:border-accent-200 dark:hover:border-accent-500/20
                hover:shadow-md transition-all duration-200 whitespace-nowrap"
            >
              <Icon className="w-4 h-4 text-accent-500" />
              <span>{action.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Input area */}
      <div className="flex items-end gap-3 pt-3 border-t border-slate-100 dark:border-white/[0.06]">
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask any topic or paste notes to simplify..."
            rows={1}
            className="w-full px-5 py-3.5 rounded-2xl bg-white dark:bg-surface-800
              border border-slate-200 dark:border-white/[0.08]
              text-sm text-slate-900 dark:text-white placeholder:text-slate-400
              focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-400
              transition-all duration-200 resize-none"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isLoading}
          className="p-3.5 rounded-2xl gradient-accent text-white
            shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30
            disabled:opacity-40 disabled:shadow-none
            transition-all duration-200"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
}

function generateResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('summarize')) {
    return '**📝 Summary Generated:**\n\nHere are the key points from your topic:\n\n1. **Core Concepts** — Focus on understanding the fundamentals before moving to advanced topics\n2. **Key Formulas** — Review the important formulas and their derivations\n3. **Practice Problems** — Solve at least 10 problems per concept\n4. **Real-world Applications** — Connect theory to practical use cases\n\nWould you like me to dive deeper into any specific area? 🎯';
  }
  if (q.includes('quiz')) {
    return '**🧠 Quick Quiz Generated:**\n\n**Q1:** What is the time complexity of binary search?\n- a) O(n)\n- b) O(log n) ✓\n- c) O(n²)\n- d) O(1)\n\n**Q2:** Which data structure uses FIFO principle?\n- a) Stack\n- b) Queue ✓\n- c) Tree\n- d) Graph\n\n**Q3:** What is the worst case of quicksort?\n- a) O(n log n)\n- b) O(n²) ✓\n- c) O(n)\n- d) O(log n)\n\nWant more questions? I can generate a full practice test! 📝';
  }
  if (q.includes('explain') || q.includes('simple') || q.includes('beginner')) {
    return '**🌟 Simple Explanation:**\n\nLet me break this down into easy-to-understand terms:\n\nThink of it like organizing a library:\n- **Arrays** = Books on a shelf (numbered slots)\n- **Linked Lists** = A treasure hunt (each note points to the next)\n- **Stacks** = A pile of plates (last in, first out)\n- **Queues** = A line at a store (first in, first out)\n\nThe key idea is choosing the RIGHT container for your data, just like choosing the right storage for different items in your house! 🏠\n\nWant me to explain any specific concept in more detail?';
  }
  return `Great question about "${query}"! 🤔\n\nHere's what I can tell you:\n\nThis is an important concept in your curriculum. The key aspects to understand are:\n\n1. **Foundation** — Make sure you understand the basic principles first\n2. **Application** — Try to connect this with real-world scenarios\n3. **Practice** — Solve related problems to strengthen your understanding\n\nWould you like me to:\n- **Summarize** the key points?\n- **Generate a quiz** to test your knowledge?\n- **Explain** it in simpler terms?\n\nI'm here to help! 💪`;
}
