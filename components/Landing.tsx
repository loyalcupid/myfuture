import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-md w-full flex flex-col items-center animate-fade-in-up">
        <div className="mb-6 p-4 bg-white/10 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          <Sparkles className="w-12 h-12 text-yellow-300" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4 leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-300">
            10년 후의 나
          </span>는<br />
          어떤 모습일까요?
        </h1>
        
        <p className="text-gray-300 mb-8 text-lg leading-relaxed">
          지금의 소비, 건강, 습관을 바탕으로<br/>
          미래의 나를 시뮬레이션 해보세요.
        </p>
        
        <div className="bg-white/5 p-4 rounded-lg mb-8 text-sm text-gray-400 border border-white/10 w-full">
          <p>※ 실제 데이터가 아닌 가벼운 시뮬레이션입니다.</p>
        </div>

        <button 
          onClick={onStart}
          className="group relative w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold text-xl shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          시작하기
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="mt-8 text-xs text-gray-500">
          더 정확한 분석은 뱅크다이어리 앱에서<br/>
          실제 금융·건강 데이터를 기반으로 제공됩니다.
        </p>
      </div>
    </div>
  );
};

export default Landing;
