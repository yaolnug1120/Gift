import React from 'react';
import { Stage1Analysis, Stage2Analysis } from '../types';
import TalentChart from './TalentChart';
import ReactMarkdown from 'react-markdown';
import { Compass, Lightbulb, Target, BookOpen } from 'lucide-react';

interface Props {
  stage1: Stage1Analysis;
  stage2?: Stage2Analysis;
  onNextStage?: () => void;
}

export default function AnalysisReport({ stage1, stage2, onNextStage }: Props) {
  const chartData = [
    { subject: '執行力', value: 85 },
    { subject: '創造力', value: 70 },
    { subject: '邏輯力', value: 90 },
    { subject: '領導力', value: 65 },
    { subject: '同理心', value: 80 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Stage 1 Section */}
      <section className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 space-y-8">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <h2 className="text-3xl font-serif italic text-stone-800">天賦探索報告</h2>
          <span className="px-3 py-1 bg-stone-100 text-stone-500 text-[10px] font-mono uppercase tracking-widest rounded-full">
            Stage 01
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
                <Compass className="w-3 h-3 mr-1" /> 天賦原廠設定
              </h3>
              <div className="text-stone-700 leading-relaxed text-sm prose prose-stone">
                <ReactMarkdown>{stage1.originalSetting}</ReactMarkdown>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
                <Lightbulb className="w-3 h-3 mr-1" /> 掌紋印證
              </h3>
              <div className="text-stone-700 leading-relaxed text-sm">
                <ReactMarkdown>{stage1.palmReading}</ReactMarkdown>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-stone-50 p-6 rounded-2xl">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-4 text-center">天賦能量雷達</h3>
              <TalentChart data={chartData} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
                <Target className="w-3 h-3 mr-1" /> 初步職涯象限
              </h3>
              <div className="flex flex-wrap gap-2">
                {stage1.careerQuadrants.map((q, i) => (
                  <span key={i} className="px-3 py-1 bg-stone-900 text-white text-xs rounded-full">
                    {q}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {!stage2 && onNextStage && (
          <div className="pt-8 border-t border-stone-100 text-center space-y-4">
            <p className="text-stone-600 italic font-serif">
              「透過你的掌紋與星盤，我們已經看見了你天生的『寶藏』。但天賦需要透過具體的行動來磨練。接下來，我想邀請你進行第二階段的探索：我們將加入 MBTI 人格測驗 與 IKIGAI 生命意義分析，看看你的性格如何與世界對接。你準備好開始了嗎？」
            </p>
            <button
              onClick={onNextStage}
              className="px-8 py-3 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-all transform hover:scale-105"
            >
              進入第二階段
            </button>
          </div>
        )}
      </section>

      {/* Stage 2 Section */}
      {stage2 && (
        <section className="bg-stone-900 text-stone-100 p-8 rounded-3xl shadow-2xl space-y-12">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-3xl font-serif italic">價值導航藍圖</h2>
            <span className="px-3 py-1 bg-white/10 text-stone-400 text-[10px] font-mono uppercase tracking-widest rounded-full">
              Stage 02
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">人格能量校準 (MBTI)</h3>
                <div className="text-stone-300 leading-relaxed text-sm prose prose-invert">
                  <ReactMarkdown>{stage2.mbtiCalibration}</ReactMarkdown>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">IKIGAI 生存價值地圖</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[10px] uppercase text-stone-500 block mb-1">使命</span>
                    <p className="text-xs">{stage2.ikigaiMap.mission}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[10px] uppercase text-stone-500 block mb-1">天職</span>
                    <p className="text-xs">{stage2.ikigaiMap.vocation}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[10px] uppercase text-stone-500 block mb-1">專業</span>
                    <p className="text-xs">{stage2.ikigaiMap.profession}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[10px] uppercase text-stone-500 block mb-1">熱情</span>
                    <p className="text-xs">{stage2.ikigaiMap.passion}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
                  <BookOpen className="w-3 h-3 mr-1" /> 最終行動藍圖
                </h3>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">學習建議</h4>
                    <p className="text-xs text-stone-400 leading-relaxed">{stage2.actionBlueprint.learningSuggestions}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">推薦職業</h4>
                    <ul className="space-y-2">
                      {stage2.actionBlueprint.careerRecommendations.map((c, i) => (
                        <li key={i} className="text-xs flex items-center text-stone-300">
                          <span className="w-1 h-1 bg-stone-500 rounded-full mr-2" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
