import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { ArrowLeft, Loader2, CheckCircle2, XCircle, Trophy, Sparkles, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizProps {
  language: string;
  unit: any;
  onBack: () => void;
}

interface Question {
  id: number;
  text: string;
  answer: string;
}

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Quiz: React.FC<QuizProps> = ({ language, unit, onBack }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const data = await api.getQuiz(unit.topics, language);
        setQuestions(data.questions);
      } catch (error) {
        console.error('Failed to fetch quiz', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [language, unit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;
    setShowAnswer(true);
  };

  const handleScore = (correct: boolean) => {
    if (correct) setScore(s => s + 1);
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setUserAnswer('');
      setShowAnswer(false);
    } else {
      setIsFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-6 text-center px-4">
        <div className="relative">
          <Loader2 className="w-12 h-12 text-accent animate-spin" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-accent/20 blur-xl rounded-full" 
          />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white tracking-widest uppercase">Initializing Assessment</h3>
          <p className="text-zinc-500 font-light">Crafting your personalized roadmap mastery quiz...</p>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const passed = score >= Math.ceil(questions.length / 2);
    return (
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="flex flex-col items-center justify-center w-full max-w-2xl text-center glass-card p-12 md:p-16 rounded-[3rem] border-white/5 shadow-2xl mx-4 overflow-hidden relative"
      >
        {/* Decorative Background Glows */}
        <div className={`absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b ${passed ? 'from-green-500/10' : 'from-red-500/10'} to-transparent`} />
        
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          transition={{ type: 'spring', delay: 0.3 }}
          className={`p-8 rounded-[2rem] mb-10 relative z-10 ${passed ? 'bg-green-500/10 border border-green-500/20 shadow-green-500/10 shadow-2xl' : 'bg-red-500/10 border border-red-500/20 shadow-red-500/10 shadow-2xl'}`}
        >
          <Trophy className={`w-20 h-20 ${passed ? 'text-green-400' : 'text-red-400'}`} />
          {passed && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: 'linear' }} className="absolute -top-4 -right-4"><Sparkles className="w-8 h-8 text-yellow-500/50" /></motion.div>}
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-black mb-4 relative z-10 tracking-tight leading-none">
          {passed ? 'Unit Mastered!' : 'Keep Grinding!'}
        </h2>
        
        <p className="text-2xl text-zinc-400 mb-10 relative z-10 font-light tracking-wide">
          Your proficiency: <span className={`font-black ${passed ? 'text-green-400' : 'text-red-400'}`}>{Math.round((score / questions.length) * 100)}%</span>
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="w-full bg-white text-black font-black uppercase tracking-[0.2em] text-xs py-5 rounded-2xl transition-all shadow-xl hover:shadow-white/10 relative z-10"
        >
          Return to Roadmap
        </motion.button>
      </motion.div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col w-full max-w-3xl px-4 md:px-0"
    >
      <div className="flex items-center justify-between mb-10">
        <motion.button 
          whileHover={{ x: -4 }}
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:text-accent transition-all" />
          <span className="text-xs font-black uppercase tracking-widest leading-none pt-0.5">Exit Assessment</span>
        </motion.button>
        
        <div className="flex items-center gap-4 bg-white/5 px-6 py-2.5 rounded-2xl border border-white/5 backdrop-blur-md shadow-inner">
           <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`w-3 h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-accent w-6' : i < currentIndex ? 'bg-accent-dark/50' : 'bg-white/10'}`} />
            ))}
           </div>
           <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{currentIndex + 1} / {questions.length}</span>
        </div>
      </div>

      <div className="glass-card p-10 md:p-14 mb-8 rounded-[3rem] border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-2 h-full bg-accent opacity-30" />
        <div className="absolute -top-12 -right-12 p-8 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors" />
        
        <AnimatePresence mode="wait">
          {!showAnswer ? (
            <motion.div 
              key="question"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-accent">
                  <BrainCircuit className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Knowledge Check</span>
                </div>
                <h3 className="text-3xl font-black text-white leading-[1.2] tracking-tight">
                  {currentQ.text}
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="relative group/input">
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 up-to-purple-500/20 rounded-3xl blur-xl opacity-0 group-focus-within/input:opacity-100 transition duration-1000" />
                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Type your explanation here..."
                    className="relative w-full bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/40 transition-all min-h-[160px] resize-none text-xl font-light leading-relaxed shadow-inner"
                    autoFocus
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={!userAnswer.trim()}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-black uppercase tracking-[0.2em] text-xs py-5 rounded-2xl transition-all shadow-xl shadow-accent/20 disabled:opacity-30 disabled:cursor-not-allowed group/btn overflow-hidden relative"
                >
                  <div className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <span className="relative z-10">Verify Answer</span>
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="feedback"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
               <div className="space-y-6">
                <div className="p-6 bg-white/5 border border-white/5 rounded-3xl group/feedback">
                  <span className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.3em] mb-3 block">Your Response</span>
                  <p className="text-zinc-200 text-lg font-light leading-relaxed">{userAnswer}</p>
                </div>
                
                <div className="p-8 bg-accent/5 border border-accent/20 rounded-3xl relative overflow-hidden group/correct">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-accent" />
                  <span className="text-[10px] text-accent font-black uppercase tracking-[0.3em] mb-3 block">Architect Review</span>
                  <p className="text-white font-mono bg-black/40 p-5 rounded-2xl mt-4 text-base leading-relaxed border border-white/5 shadow-inner">
                    {currentQ.answer}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex flex-col items-center">
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">Honesty Check: Did you capture the essence?</p>
                <div className="flex gap-4 w-full">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleScore(false)}
                    className="flex-1 flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-5 rounded-2xl transition-all font-black uppercase tracking-widest text-[10px]"
                  >
                    <XCircle className="w-5 h-5" />
                    <span>Incomplete</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleScore(true)}
                    className="flex-1 flex items-center justify-center gap-3 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 py-5 rounded-2xl transition-all font-black uppercase tracking-widest text-[10px]"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Mastered</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Quiz;
