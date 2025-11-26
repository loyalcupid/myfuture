import React, { useState } from 'react';
import { ResultProfile, NormalizedScores } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ShieldCheck, TrendingUp, Heart, Wallet, ChevronRight, CheckCircle, Download } from 'lucide-react';

interface ResultProps {
  profile: ResultProfile;
  scores: NormalizedScores;
  onReset: () => void;
}

const Result: React.FC<ResultProps> = ({ profile, scores, onReset }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    agreed: false,
    marketing: false
  });

  const chartData = [
    { subject: '재정', A: scores.finance, fullMark: 10 },
    { subject: '건강', A: scores.health, fullMark: 10 },
    { subject: '안정', A: scores.stability, fullMark: 10 },
    { subject: '성장', A: scores.growth, fullMark: 10 },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) {
      alert("개인정보 수집 이용에 동의해주세요.");
      return;
    }
    // Simulate API call
    console.log("Submitting form:", formData, scores, profile.key);
    setTimeout(() => {
        setFormSubmitted(true);
    }, 800);
  };

  const currentYear = new Date().getFullYear();
  const futureYear = currentYear + 10;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Header Card */}
      <div className="bg-slate-900 text-white p-8 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 text-center mt-4">
          <p className="text-blue-300 font-semibold mb-2 text-sm tracking-wider uppercase">Future Report</p>
          <h1 className="text-3xl font-bold mb-1">{futureYear}년의 당신</h1>
          <h2 className="text-xl text-yellow-300 font-bold mb-4">{profile.title}</h2>
          <p className="text-slate-300 text-sm leading-relaxed max-w-xs mx-auto">
            "{profile.summary}"
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 -mt-8 relative z-20">
        
        {/* Chart Card */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <h3 className="text-center font-bold text-slate-700 mb-4 flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            나의 미래 지표
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid gridType="polygon" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                <Radar
                  name="Score"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend Items */}
          <div className="grid grid-cols-2 gap-3 mt-2">
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded text-xs">
                <Wallet className="w-4 h-4 text-blue-500" />
                <span className="text-slate-600">재정: {scores.finance}/10</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded text-xs">
                <Heart className="w-4 h-4 text-red-500" />
                <span className="text-slate-600">건강: {scores.health}/10</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded text-xs">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span className="text-slate-600">안정: {scores.stability}/10</span>
            </div>
             <div className="flex items-center gap-2 bg-slate-50 p-2 rounded text-xs">
                <TrendingUp className="w-4 h-4 text-purple-500" />
                <span className="text-slate-600">성장: {scores.growth}/10</span>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border-l-4 border-blue-500">
          <h3 className="font-bold text-lg mb-3 text-slate-800">{profile.subtitle}</h3>
          <p className="text-slate-600 text-sm leading-7">
            {profile.description}
          </p>
        </div>

        {/* Lead Gen Form */}
        <div className="bg-slate-100 rounded-2xl p-6 mb-8 border border-slate-200">
          {formSubmitted ? (
             <div className="text-center py-8 animate-fade-in">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">신청 완료!</h3>
                <p className="text-slate-600 text-sm">
                  입력하신 번호로<br/>
                  상세 리포트 링크를 보내드렸습니다.
                </p>
             </div>
          ) : (
            <>
              <h3 className="font-bold text-slate-800 mb-2 text-center">리포트 무료로 받기</h3>
              <p className="text-xs text-slate-500 text-center mb-6">
                실제 데이터를 기반으로 한 더 정확한 분석이 필요하신가요?
              </p>
              
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="이름"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="휴대폰 번호 (-없이 입력)"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2 pt-2">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      checked={formData.agreed}
                      onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
                    />
                    <span className="text-xs text-slate-500 leading-tight">
                      [필수] 개인정보 수집 및 이용에 동의합니다.
                    </span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      checked={formData.marketing}
                      onChange={(e) => setFormData({...formData, marketing: e.target.checked})}
                    />
                    <span className="text-xs text-slate-500 leading-tight">
                      [선택] 유용한 금융 정보 및 이벤트 알림 받기
                    </span>
                  </label>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  카카오톡으로 리포트 받기
                </button>
              </form>
            </>
          )}
        </div>

        {/* Bank Diary App CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg mb-8 text-center">
            <h3 className="font-bold text-lg mb-2">뱅크다이어리 앱 설치</h3>
            <p className="text-blue-100 text-sm mb-4">
                내 모든 금융·건강 자산을<br/>
                한눈에 관리하고 미래를 설계하세요.
            </p>
            <button 
                onClick={() => alert("앱스토어로 이동합니다.")}
                className="inline-flex items-center bg-white text-blue-600 px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors"
            >
                <Download className="w-4 h-4 mr-2" />
                앱 다운로드
            </button>
        </div>
        
        <div className="text-center">
           <button onClick={onReset} className="text-slate-400 text-xs underline hover:text-slate-600">
               처음으로 돌아가기
           </button>
        </div>

      </div>
    </div>
  );
};

export default Result;
