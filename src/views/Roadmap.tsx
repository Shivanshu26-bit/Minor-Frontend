import React from 'react';
import { ArrowLeft, CheckCircle, Lock, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface RoadmapProps {
  roadmapData: any;
  onBack: () => void;
  onStartUnit: (unit: any) => void;
}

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
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
  },
};

const Roadmap: React.FC<RoadmapProps> = ({ roadmapData, onBack, onStartUnit }) => {
  if (!roadmapData) return null;

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col w-full max-w-5xl p-6 md:p-12 min-h-screen"
    >
      <motion.div variants={itemVariants} className="flex items-center justify-between mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:text-accent transition-all" />
          <span className="text-sm font-medium tracking-wide">Back to Goal</span>
        </button>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-[1.1] text-gradient">
          {roadmapData.title}
        </h2>
        <p className="text-xl text-zinc-400 font-light max-w-2xl mx-auto">
          Your personalized architected path to mastering <span className="text-white italic font-medium">skills</span>.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full relative">
        {roadmapData.units.map((unit: any, index: number) => {
          const isCompleted = unit.status === 'completed';
          const isActive = unit.status === 'active';
          const isLocked = unit.status === 'locked';

          return (
            <motion.div 
              key={unit.id}
              variants={itemVariants}
              whileHover={!isLocked ? { y: -8, scale: 1.01 } : {}}
              className={`group flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 relative overflow-hidden shadow-2xl ${
                isCompleted ? 'bg-zinc-900/40 border-green-500/20 shadow-green-500/5' :
                isActive ? 'bg-zinc-900/60 border-accent/40 shadow-accent/20 ring-1 ring-accent/20' :
                'bg-bgMain/50 border-white/5 opacity-50 grayscale hover:grayscale-0 transition-all duration-700'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className={`flex items-center justify-center w-10 h-10 rounded-2xl text-sm font-black border ${
                    isCompleted ? 'bg-green-500/10 text-green-400 border-green-500/30' :
                    isActive ? 'bg-accent/10 text-accent border-accent/30' :
                    'bg-white/5 text-zinc-600 border-white/5'
                  }`}>
                    {index + 1}
                  </span>
                  <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-white transition-colors">
                    {unit.title}
                  </h3>
                </div>
                {isCompleted && <CheckCircle className="w-6 h-6 text-green-400" />}
                {isLocked && <Lock className="w-5 h-5 text-zinc-600" />}
                {isActive && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-accent/20 text-accent rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    Active
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-8 flex-grow">
                {unit.topics.map((topic: string) => (
                  <span 
                    key={topic} 
                    className="px-4 py-1.5 glass bg-white/5 border border-white/5 rounded-full text-xs text-zinc-400 font-medium group-hover:text-zinc-200 transition-colors"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {isActive && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onStartUnit(unit)}
                  className="w-full flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-2xl transition-all shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)] group/btn relative overflow-hidden"
                >
                   <div className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <PlayCircle className="w-5 h-5 relative z-10 group-hover/btn:scale-110 transition-transform" />
                  <span className="relative z-10 uppercase tracking-widest text-xs">Start Learning</span>
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Roadmap;
