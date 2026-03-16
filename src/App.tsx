import { useState } from 'react';
import LanguageSelect from './views/LanguageSelect';
import LevelSelect from './views/LevelSelect';
import GoalInput from './views/GoalInput';
import Roadmap from './views/Roadmap';
import Chat from './views/Chat';
import Quiz from './views/Quiz';
import { motion, AnimatePresence } from 'framer-motion';
export type ViewState = 'LANGUAGE_SELECT' | 'LEVEL_SELECT' | 'GOAL_INPUT' | 'ROADMAP' | 'CHAT' | 'QUIZ';

export interface AppState {
  view: ViewState;
  language: string;
  level: string;
  goal: string;
  roadmapData: any;
  activeUnit: any;
}

function App() {
  const [state, setState] = useState<AppState>({
    view: 'LANGUAGE_SELECT',
    language: '',
    level: '',
    goal: '',
    roadmapData: null,
    activeUnit: null,
  });

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const renderView = () => {
    switch (state.view) {
      case 'LANGUAGE_SELECT':
        return <LanguageSelect onSelect={(lang: string) => updateState({ language: lang, view: 'LEVEL_SELECT' })} />;
      case 'LEVEL_SELECT':
        return <LevelSelect 
          language={state.language}
          onBack={() => updateState({ view: 'LANGUAGE_SELECT' })} 
          onSelect={(lvl: string) => updateState({ level: lvl, view: 'GOAL_INPUT' })} 
        />;
      case 'GOAL_INPUT':
        return <GoalInput 
          language={state.language}
          level={state.level}
          onBack={() => updateState({ view: 'LEVEL_SELECT' })} 
          onComplete={(goal: string, roadmap: any) => updateState({ goal, roadmapData: roadmap, view: 'ROADMAP' })}
        />;
      case 'ROADMAP':
        return <Roadmap 
          roadmapData={state.roadmapData}
          onBack={() => updateState({ view: 'GOAL_INPUT' })}
          onStartUnit={(unit: any) => updateState({ activeUnit: unit, view: 'CHAT' })}
        />;
      case 'CHAT':
        return <Chat 
          language={state.language}
          roadmapData={state.roadmapData}
          activeUnit={state.activeUnit}
          onBack={() => updateState({ view: 'ROADMAP' })}
          onTakeQuiz={() => updateState({ view: 'QUIZ' })}
        />;
      case 'QUIZ':
        return <Quiz 
          language={state.language}
          unit={state.activeUnit}
          onBack={() => updateState({ view: 'ROADMAP' })}
        />;
      default:
        return <LanguageSelect onSelect={(lang: string) => updateState({ language: lang, view: 'LEVEL_SELECT' })} />;
    }
  };

  return (
    <div className="min-h-screen bg-bgMain text-zinc-100 font-sans selection:bg-accent/30 selection:text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decorative Blobs moved to CSS, but keeping container structure */}
      <AnimatePresence mode="wait">
        <motion.div
          key={state.view + (state.language || '')}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center items-center relative z-10"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
