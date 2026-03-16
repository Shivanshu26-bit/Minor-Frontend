import React from 'react';
import { ArrowLeft, BookOpen, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface LevelSelectProps {
  language: string;
  onBack: () => void;
  onSelect: (level: string) => void;
}

const levels = [
  { 
    id: 'Beginner', 
    title: 'Beginner', 
    icon: BookOpen,
    description: 'Starting from scratch. Learn the basics and fundamentals.',
    color: 'from-blue-500/20 to-cyan-500/10'
  },
  { 
    id: 'Intermediate', 
    title: 'Intermediate', 
    icon: Target,
    description: 'Familiar with syntax. Ready to build projects and learn advanced structures.',
    color: 'from-accent/20 to-indigo-500/10'
  },
  { 
    id: 'Advanced', 
    title: 'Advanced', 
    icon: Zap,
    description: 'Experienced developer. Looking to master complex patterns and architecture.',
    color: 'from-purple-500/20 to-pink-500/10'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const LevelSelect: React.FC<LevelSelectProps> = ({ language, onBack, onSelect }) => {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col w-full max-w-4xl p-6 md:p-12"
    >
      <motion.button 
        variants={itemVariants}
        onClick={onBack}
        whileHover={{ x: -4 }}
        className="flex items-center gap-2 text-zinc-400 hover:text-white mb-10 w-fit transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:text-accent transition-colors" />
        <span className="text-sm font-medium tracking-wide">Back to Languages</span>
      </motion.button>

      <motion.div variants={itemVariants} className="mb-12">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
          Select your <span className="text-accent italic">{language}</span> level
        </h2>
        <p className="text-lg text-zinc-400 max-w-xl font-light">
          We'll tailor your roadmap based on your current expertise to ensure the best learning path.
        </p>
      </motion.div>

      <div className="flex flex-col gap-6 w-full">
        {levels.map((level) => {
          const Icon = level.icon;
          return (
            <motion.button
              key={level.id}
              variants={itemVariants}
              whileHover={{ x: 10, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(level.id)}
              className="group relative flex items-center gap-6 p-8 glass-card rounded-3xl text-left overflow-hidden shadow-2xl"
            >
              {/* Animated Accent Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${level.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 p-4 bg-zinc-800/50 rounded-2xl group-hover:bg-accent/20 transition-all duration-300 shadow-inner">
                <Icon className="w-8 h-8 text-zinc-400 group-hover:text-accent group-hover:scale-110 transition-all duration-300" />
              </div>
              
              <div className="relative z-10 flex-1">
                <h3 className="text-2xl font-bold mb-1 text-zinc-100 group-hover:text-white">
                  {level.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors max-w-2xl font-light">
                  {level.description}
                </p>
              </div>

              <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                <ArrowLeft className="w-6 h-6 rotate-180 text-accent" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default LevelSelect;
