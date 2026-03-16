import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, PlayCircle, Menu, X, Check, Copy, Sparkles, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import CodeBlock from '../components/CodeBlock';

interface ChatProps {
  language: string;
  roadmapData: any;
  activeUnit: any;
  onBack: () => void;
  onTakeQuiz: () => void;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const renderMessageContent = (content: string) => {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts.map((part, index) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const match = part.match(/```(\w+)?\n([\s\S]*?)```/);
      const code = match ? match[2] : part.slice(3, -3);
      return (
        <motion.div 
          key={index} 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="my-4"
        >
          <CodeBlock code={code.trim()} />
        </motion.div>
      );
    }
    return <p key={index} className="whitespace-pre-wrap leading-relaxed mb-4 last:mb-0 font-light">{part}</p>;
  });
};

const Chat: React.FC<ChatProps> = ({ language, roadmapData, activeUnit, onBack, onTakeQuiz }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: `Hello! Let's conquer the unit: **${activeUnit.title}** in ${language}. Ask me any question or tell me what topic you want to start with: ${activeUnit.topics.join(', ')}.`
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await api.sendChat(userMessage, language);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: res.reply }]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex w-full h-[90vh] max-w-6xl glass-card rounded-[2.5rem] overflow-hidden shadow-2xl relative border-white/5 mx-4">
      {/* Mobile Sidebar Toggle */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden absolute top-6 left-6 z-50 p-2 glass rounded-xl border-white/10"
      >
        {isSidebarOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
      </motion.button>

      {/* Sidebar */}
      <motion.div 
        initial={false}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        className={`
          absolute md:relative z-40 h-full w-72 bg-black/40 backdrop-blur-3xl border-r border-white/5 shrink-0 transition-all duration-300 md:translate-x-0 flex flex-col
          ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
        `}
      >
        <div className="p-8 border-b border-white/5">
          <button 
            onClick={onBack} 
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-8 text-xs font-bold uppercase tracking-widest group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Roadmap</span>
          </button>
          <h2 className="text-xl font-black truncate text-gradient leading-tight">{roadmapData.title}</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {roadmapData.units.map((unit: any) => (
            <motion.div 
              key={unit.id}
              whileHover={{ scale: 1.02 }}
              className={`p-4 rounded-2xl border transition-all duration-300 cursor-default ${
                unit.id === activeUnit.id 
                  ? 'bg-accent/10 border-accent/30 text-white shadow-lg' 
                  : 'bg-transparent border-transparent text-zinc-500 hover:bg-white/5'
              }`}
            >
              <div className="text-sm font-bold truncate mb-1">{unit.title}</div>
              <div className="text-[10px] opacity-50 uppercase tracking-widest">{unit.topics.length} topics</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-transparent relative">
        {/* Header */}
        <div className="flex items-center justify-between p-6 px-8 md:px-10 border-b border-white/5 backdrop-blur-md bg-black/10">
          <div className="flex flex-col">
            <span className="text-xs text-accent font-black uppercase tracking-[0.2em] mb-1">{language}</span>
            <span className="text-xl font-black text-white">{activeUnit.title}</span>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onTakeQuiz}
            className="flex items-center gap-2 px-6 py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-xl hover:shadow-white/10"
          >
            <PlayCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Take Quiz</span>
          </motion.button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`p-2 rounded-xl border ${msg.role === 'user' ? 'bg-accent/20 border-accent/30' : 'bg-white/5 border-white/10'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-accent-light" /> : <Bot className="w-4 h-4 text-zinc-300" />}
                </div>
                <div className={`max-w-[85%] md:max-w-[80%] p-6 rounded-3xl ${
                  msg.role === 'user' 
                  ? 'bg-accent text-white rounded-tr-none shadow-xl shadow-accent/10' 
                  : 'bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-tl-none text-zinc-200 shadow-2xl'
                }`}>
                  {msg.role === 'assistant' ? renderMessageContent(msg.content) : <p className="whitespace-pre-wrap font-light text-lg">{msg.content}</p>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start items-center gap-4"
            >
               <div className="p-2 rounded-xl border bg-white/5 border-white/10">
                <Bot className="w-4 h-4 text-zinc-300 animate-pulse" />
              </div>
              <div className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 rounded-tl-none flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-10 border-t border-white/5 bg-black/20 backdrop-blur-md">
          <form onSubmit={handleSend} className="relative flex items-center max-w-4xl mx-auto group">
            {/* Input Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-focus-within:opacity-100 transition duration-1000" />
            
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message your Code Buddy..."
              className="relative w-full bg-zinc-900/50 border border-white/10 rounded-2xl py-5 pl-6 pr-16 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all min-h-[64px] max-h-[200px] resize-none overflow-y-auto text-lg font-light shadow-2xl"
              rows={1}
            />
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-4 p-3 bg-accent hover:bg-accent-dark text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed group/btn shadow-lg"
            >
              <Send className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </motion.button>
          </form>
          <div className="text-center mt-4">
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em]">PROJEXA AI Insights Engine v2.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
