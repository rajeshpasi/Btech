import { motion } from 'framer-motion';

export default function ChatBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-[85%] sm:max-w-[75%] ${isUser ? 'order-1' : 'order-1'}`}>
        {/* Avatar */}
        {!isUser && (
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-6 h-6 rounded-full gradient-accent flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">AI</span>
            </div>
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">LearnAI</span>
            <span className="text-[10px] text-slate-300 dark:text-slate-600">{message.timestamp}</span>
          </div>
        )}

        {/* Bubble */}
        <div
          className={`rounded-2xl px-5 py-3.5 text-sm leading-relaxed
            ${isUser
              ? 'gradient-accent text-white rounded-br-md'
              : 'bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-white/[0.06] rounded-bl-md'
            }`}
        >
          {/* Render markdown-style content */}
          <div className="space-y-2 [&_strong]:font-bold [&_code]:bg-black/10 [&_code]:dark:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono">
            {message.content.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={i} className={`font-bold ${isUser ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{line.replace(/\*\*/g, '')}</p>;
              }
              if (line.startsWith('```')) return null;
              if (line.startsWith('- ') || line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
                return <p key={i} className="pl-3">{line}</p>;
              }
              if (line === '') return <div key={i} className="h-1" />;
              return <p key={i}>{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
            })}
          </div>
        </div>

        {isUser && (
          <p className="text-[10px] text-slate-300 dark:text-slate-600 text-right mt-1">{message.timestamp}</p>
        )}
      </div>
    </motion.div>
  );
}
