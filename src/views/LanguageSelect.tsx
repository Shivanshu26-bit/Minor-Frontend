import React from 'react';
import { Terminal, Code2, Cpu, Globe, Database, Layout, Palette, FileJson } from 'lucide-react';
import { motion } from 'framer-motion';

interface LanguageSelectProps {
  onSelect: (language: string) => void;
}

const languages = [
  { name: 'Java', emoji: '☕', icon: Cpu, color: 'from-orange-500/20 to-red-500/20' },
  { name: 'Python', emoji: '🐍', icon: Code2, color: 'from-blue-500/20 to-yellow-500/20' },
  { name: 'SQL', emoji: '📊', icon: Database, color: 'from-purple-500/20 to-blue-500/20' },
  { name: 'HTML', emoji: '🌐', icon: Globe, color: 'from-orange-400/20 to-orange-600/20' },
  { name: 'CSS', emoji: '🎨', icon: Palette, color: 'from-blue-400/20 to-indigo-600/20' },
  { name: 'React', emoji: '⚛️', icon: Layout, color: 'from-cyan-400/20 to-blue-500/20' },
  { name: 'Node.js', emoji: '🟢', icon: Cpu, color: 'from-green-500/20 to-emerald-600/20' },
  { name: 'MongoDB', emoji: '🍃', icon: FileJson, color: 'from-emerald-500/20 to-green-700/20' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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

const LanguageSelect: React.FC<LanguageSelectProps> = ({ onSelect }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse-slow transition-delay-1000" />
      
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="z-10 flex flex-col items-center w-full max-w-6xl"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8 glass px-5 py-2 rounded-full border-white/5 shadow-2xl">
          <Terminal className="w-5 h-5 text-accent" />
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent-light">Version 2.0 Alpha</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="text-center mb-16 space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] text-gradient select-none pb-2">
            PROJEXA
          </h1>
          <p className="text-lg md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
            Your intelligent <span className="text-white font-medium italic">Code Buddy</span> for crafting professional learning roadmaps.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 w-full"
        >
          {languages.map((lang) => {
            const Icon = lang.icon;
            return (
              <motion.button
                key={lang.name}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(lang.name)}
                className={`group relative flex flex-col items-center justify-center gap-4 p-8 glass-card rounded-3xl overflow-hidden`}
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10 p-4 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-zinc-400 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <div className="relative z-10 text-center">
                  <span className="block text-2xl mb-1">{lang.emoji}</span>
                  <span className="block font-semibold text-lg text-zinc-300 group-hover:text-white transition-colors">
                    {lang.name}
                  </span>
                </div>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LanguageSelect;
