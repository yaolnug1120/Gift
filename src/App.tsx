import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import Stage1Form from './components/Stage1Form';
import Stage2Form from './components/Stage2Form';
import AnalysisReport from './components/AnalysisReport';
import { StudentProfile, AppStage, Stage1Analysis, Stage2Analysis } from './types';
import { analyzeStage1, analyzeStage2 } from './services/geminiService';

export default function App() {
  const [stage, setStage] = useState<AppStage>('intro');
  const [profile, setProfile] = useState<StudentProfile>({
    name: '',
    birthday: '',
    birthTime: '',
    bloodType: 'O',
  });
  const [stage1Analysis, setStage1Analysis] = useState<Stage1Analysis | null>(null);
  const [stage2Analysis, setStage2Analysis] = useState<Stage2Analysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStage1Submit = async (data: Partial<StudentProfile>) => {
    const updatedProfile = { ...profile, ...data };
    setProfile(updatedProfile);
    setLoading(true);
    try {
      const analysis = await analyzeStage1(updatedProfile);
      setStage1Analysis(analysis);
      setStage('stage1_report');
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStage2Submit = async (data: Partial<StudentProfile>) => {
    const updatedProfile = { ...profile, ...data };
    setProfile(updatedProfile);
    setLoading(true);
    try {
      if (stage1Analysis) {
        const analysis = await analyzeStage2(updatedProfile, stage1Analysis);
        setStage2Analysis(analysis);
        setStage('final_report');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-900 font-sans selection:bg-stone-200">
      {/* Header */}
      <header className="py-8 px-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-serif italic font-bold tracking-tight">天賦導師</h1>
            <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">Student Talent Explorer</p>
          </div>
        </div>
        <nav className="hidden md:flex space-x-8 text-xs font-mono uppercase tracking-widest text-stone-500">
          <a href="#" className="hover:text-stone-900 transition-colors">關於平台</a>
          <a href="#" className="hover:text-stone-900 transition-colors">隱私條款</a>
          <a href="#" className="hover:text-stone-900 transition-colors">聯繫導師</a>
        </nav>
      </header>

      <main className="px-6 py-12">
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto text-center space-y-12"
            >
              <div className="space-y-6">
                <h2 className="text-6xl md:text-8xl font-serif italic leading-tight text-stone-800">
                  探索你的<br />
                  <span className="text-stone-400">原廠設定</span>
                </h2>
                <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
                  融合東西方玄學與現代心理學，我們將引導你從先天命理出發，
                  結合後天價值觀，找到屬於你的生命意義與職涯方向。
                </p>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <button
                  onClick={() => setStage('stage1')}
                  className="group px-10 py-5 bg-stone-900 text-white rounded-full flex items-center space-x-3 hover:bg-stone-800 transition-all shadow-2xl shadow-stone-200"
                >
                  <span className="font-medium">開始天賦之旅</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-20">
                <div className="p-8 bg-white rounded-3xl border border-black/5 text-left space-y-4">
                  <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                    <span className="font-serif italic text-lg">01</span>
                  </div>
                  <h3 className="font-serif italic text-xl">先天命理</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">紫微斗數、五行能量、掌紋印證，解讀你的天賦基因。</p>
                </div>
                <div className="p-8 bg-white rounded-3xl border border-black/5 text-left space-y-4">
                  <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                    <span className="font-serif italic text-lg">02</span>
                  </div>
                  <h3 className="font-serif italic text-xl">後天實踐</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">MBTI 人格校準與 IKIGAI 價值導航，對接現實世界。</p>
                </div>
                <div className="p-8 bg-white rounded-3xl border border-black/5 text-left space-y-4">
                  <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                    <span className="font-serif italic text-lg">03</span>
                  </div>
                  <h3 className="font-serif italic text-xl">行動藍圖</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">具體的學習建議與三項推薦職業，開啟職涯新篇章。</p>
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'stage1' && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Stage1Form onNext={handleStage1Submit} />
            </motion.div>
          )}

          {stage === 'stage1_report' && stage1Analysis && (
            <motion.div
              key="stage1_report"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnalysisReport
                stage1={stage1Analysis}
                onNextStage={() => setStage('stage2')}
              />
            </motion.div>
          )}

          {stage === 'stage2' && (
            <motion.div
              key="stage2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Stage2Form onNext={handleStage2Submit} />
            </motion.div>
          )}

          {stage === 'final_report' && stage1Analysis && stage2Analysis && (
            <motion.div
              key="final_report"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <AnalysisReport
                stage1={stage1Analysis}
                stage2={stage2Analysis}
              />
              <div className="text-center pb-20">
                <button
                  onClick={() => {
                    setStage('intro');
                    setStage1Analysis(null);
                    setStage2Analysis(null);
                    setProfile({ name: '', birthday: '', birthTime: '', bloodType: 'O' });
                  }}
                  className="px-6 py-2 border border-stone-300 text-stone-500 rounded-full text-xs font-mono uppercase tracking-widest hover:bg-stone-100 transition-colors"
                >
                  重新開始探索
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-white space-y-6"
          >
            <Loader2 className="w-12 h-12 animate-spin text-stone-400" />
            <div className="text-center space-y-2">
              <p className="text-xl font-serif italic">正在解讀命運的脈絡...</p>
              <p className="text-xs font-mono uppercase tracking-widest text-stone-500">Connecting with the Cosmos</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-stone-200 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2 opacity-50">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">© 2026 Student Talent Explorer</span>
          </div>
          <div className="flex space-x-6 text-[10px] font-mono uppercase tracking-widest text-stone-400">
            <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
