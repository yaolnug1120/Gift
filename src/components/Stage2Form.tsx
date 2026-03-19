import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Heart, Star, Globe, DollarSign, Search } from 'lucide-react';

interface Props {
  onNext: (data: Partial<StudentProfile>) => void;
}

export default function Stage2Form({ onNext }: Props) {
  const [formData, setFormData] = useState<Partial<StudentProfile>>({
    mbti: '',
    ikigai: {
      love: '',
      goodAt: '',
      worldNeeds: '',
      paidFor: '',
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-black/5">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif italic text-stone-800">第二階段：後天實踐與價值導航</h2>
        <p className="text-sm text-stone-500">結合 MBTI 與 IKIGAI，讓我們找到您的生命意義。</p>
      </div>

      <div className="space-y-6">
        <div className="relative">
          <label className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1 block">MBTI 類型</label>
          <div className="flex items-center border-b border-stone-200 focus-within:border-stone-800 transition-colors">
            <Search className="w-4 h-4 text-stone-400 mr-2" />
            <input
              required
              type="text"
              value={formData.mbti}
              onChange={(e) => setFormData({ ...formData, mbti: e.target.value.toUpperCase() })}
              className="w-full py-2 bg-transparent outline-none text-stone-800"
              placeholder="例如：INFJ, ENTJ..."
              maxLength={4}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
              <Heart className="w-3 h-3 mr-1 text-rose-400" /> 你喜愛的
            </label>
            <textarea
              required
              value={formData.ikigai?.love}
              onChange={(e) => setFormData({ ...formData, ikigai: { ...formData.ikigai!, love: e.target.value } })}
              className="w-full p-3 bg-stone-50 rounded-xl outline-none text-sm text-stone-800 border border-transparent focus:border-stone-200 h-24 resize-none"
              placeholder="什麼事讓你感到熱忱？"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
              <Star className="w-3 h-3 mr-1 text-amber-400" /> 你擅長的
            </label>
            <textarea
              required
              value={formData.ikigai?.goodAt}
              onChange={(e) => setFormData({ ...formData, ikigai: { ...formData.ikigai!, goodAt: e.target.value } })}
              className="w-full p-3 bg-stone-50 rounded-xl outline-none text-sm text-stone-800 border border-transparent focus:border-stone-200 h-24 resize-none"
              placeholder="你的天賦與技能是什麼？"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
              <Globe className="w-3 h-3 mr-1 text-emerald-400" /> 世界需要的
            </label>
            <textarea
              required
              value={formData.ikigai?.worldNeeds}
              onChange={(e) => setFormData({ ...formData, ikigai: { ...formData.ikigai!, worldNeeds: e.target.value } })}
              className="w-full p-3 bg-stone-50 rounded-xl outline-none text-sm text-stone-800 border border-transparent focus:border-stone-200 h-24 resize-none"
              placeholder="你如何為社會創造價值？"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 flex items-center">
              <DollarSign className="w-3 h-3 mr-1 text-blue-400" /> 能獲取報酬的
            </label>
            <textarea
              required
              value={formData.ikigai?.paidFor}
              onChange={(e) => setFormData({ ...formData, ikigai: { ...formData.ikigai!, paidFor: e.target.value } })}
              className="w-full p-3 bg-stone-50 rounded-xl outline-none text-sm text-stone-800 border border-transparent focus:border-stone-200 h-24 resize-none"
              placeholder="哪些事可以成為你的職業？"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-colors shadow-lg shadow-stone-200"
      >
        生成最終藍圖
      </button>
    </form>
  );
}
