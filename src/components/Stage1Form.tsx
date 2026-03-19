import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Camera, Calendar, Clock, User, Droplets } from 'lucide-react';

interface Props {
  onNext: (data: Partial<StudentProfile>) => void;
}

export default function Stage1Form({ onNext }: Props) {
  const [formData, setFormData] = useState<Partial<StudentProfile>>({
    name: '',
    birthday: '',
    birthTime: '',
    bloodType: 'O',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-sm border border-black/5">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif italic text-stone-800">第一階段：先天命理天賦探索</h2>
        <p className="text-sm text-stone-500">請提供您的基本資料，讓我們為您開啟天賦之門。</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <label className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1 block">姓名</label>
          <div className="flex items-center border-b border-stone-200 focus-within:border-stone-800 transition-colors">
            <User className="w-4 h-4 text-stone-400 mr-2" />
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full py-2 bg-transparent outline-none text-stone-800"
              placeholder="您的姓名"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1 block">生日</label>
            <div className="flex items-center border-b border-stone-200 focus-within:border-stone-800 transition-colors">
              <Calendar className="w-4 h-4 text-stone-400 mr-2" />
              <input
                required
                type="date"
                value={formData.birthday}
                onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                className="w-full py-2 bg-transparent outline-none text-stone-800"
              />
            </div>
          </div>
          <div className="relative">
            <label className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1 block">出生時辰</label>
            <div className="flex items-center border-b border-stone-200 focus-within:border-stone-800 transition-colors">
              <Clock className="w-4 h-4 text-stone-400 mr-2" />
              <input
                required
                type="time"
                value={formData.birthTime}
                onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                className="w-full py-2 bg-transparent outline-none text-stone-800"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <label className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1 block">血型</label>
          <div className="flex items-center border-b border-stone-200 focus-within:border-stone-800 transition-colors">
            <Droplets className="w-4 h-4 text-stone-400 mr-2" />
            <select
              value={formData.bloodType}
              onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
              className="w-full py-2 bg-transparent outline-none text-stone-800 appearance-none"
            >
              <option value="A">A 型</option>
              <option value="B">B 型</option>
              <option value="O">O 型</option>
              <option value="AB">AB 型</option>
            </select>
          </div>
        </div>

        <div className="p-4 bg-stone-50 rounded-xl border border-dashed border-stone-300 text-center">
          <Camera className="w-8 h-8 text-stone-400 mx-auto mb-2" />
          <p className="text-xs text-stone-500">上傳雙手掌紋照片 (選填)</p>
          <p className="text-[10px] text-stone-400 mt-1">您的隱私資料僅供此對話分析使用</p>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-colors shadow-lg shadow-stone-200"
      >
        開始先天探索
      </button>
    </form>
  );
}
