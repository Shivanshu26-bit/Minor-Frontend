import React, { useState } from 'react';
import { ArrowLeft, Loader2, Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';

interface GoalInputProps {
  language: string;
  level: string;
  onBack: () => void;
  onComplete: (goal: string, roadmap: any) => void;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 100 },
  },
};

const GoalInput: React.FC<GoalInputProps> = ({ language, level, onBack, onComplete }) => {
  const [goal, setGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setIsLoading(true);
    try {
      const roadmapData = await api.getRoadmap(language, level, goal);
      onComplete(goal, roadmapData);
    } catch (error) {
      console.error('Failed to generate roadmap:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col w-full max-w-3xl p-6 md:p-12"
    >
      <motion.button 
        variants={itemVariants}
        onClick={onBack}
        whileHover={{ x: -4 }}
        className="flex items-center gap-2 text-zinc-400 hover:text-white mb-10 w-fit transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:text-accent transition-colors" />
        <span className="text-sm font-medium tracking-wide">Back to Level</span>
      </motion.button>

      <motion.div variants={itemVariants} className="mb-12 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
          What is your <span className="text-accent italic">objective</span> with {language}?
        </h2>
        <p className="text-lg text-zinc-400 max-w-xl font-light">
          Describe your vision—whether it's building a specific app, mastering a concept, or preparing for an interview.
        </p>
      </motion.div>

      <motion.form 
        variants={itemVariants}
        onSubmit={handleSubmit} 
        className="flex flex-col gap-8"
      >
        <div className="relative group">
          {/* Textarea Glow Backdrop */}
          <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-purple-500/20 rounded-[2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition duration-1000" />
          
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={`e.g. I want to build a real-time analytics dashboard with React and Socket.io...`}
            className="relative w-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all min-h-[200px] resize-none text-xl font-light leading-relaxed shadow-2xl"
            autoFocus
          />
          
          <div className="absolute bottom-6 right-8 text-zinc-500 text-sm font-mono pointer-events-none">
            {goal.length} chars
          </div>
        </div>
        
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={!goal.trim() || isLoading}
          className="relative flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold py-5 px-10 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group shadow-[0_0_30px_-5px_rgba(99,102,241,0.5)]"
        >
          {/* Button Shimmer Effect */}
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-3"
              >
                <Loader2 className="w-6 h-6 animate-spin text-white" />
                <span className="tracking-wide uppercase text-sm">Crafting Roadmap...</span>
              </motion.div>
            ) : (
              <motion.div 
                key="default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-3"
              >
                <Sparkles className="w-6 h-6 text-accent-light group-hover:rotate-12 transition-transform" />
                <span className="tracking-widest uppercase text-sm">Generate My Roadmap</span>
                <Send className="w-4 h-4 opacity-50 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.form>
    </motion.div>
  );
};

export default GoalInput;
