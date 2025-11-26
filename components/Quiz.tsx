import React, { useState, useEffect } from 'react';
import { Question, Option } from '../types';

interface QuizProps {
  question: Question;
  currentStep: number;
  totalSteps: number;
  onAnswer: (option: Option) => void;
}

const Quiz: React.FC<QuizProps> = ({ question, currentStep, totalSteps, onAnswer }) => {
  const [animating, setAnimating] = useState(false);

  // Trigger animation when question changes
  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => setAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [question.id]);

  const progressPercentage = ((currentStep - 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header / Progress */}
      <div className="sticky top-0 bg-white z-10 px-6 py-4 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-slate-500">
            Q {currentStep} <span className="text-slate-300">/ {totalSteps}</span>
          </span>
          <span className="text-xs text-blue-600 font-medium">Future Simulator</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Body */}
      <div className="flex-1 flex flex-col p-6 max-w-lg mx-auto w-full justify-center">
        <h2 className={`text-2xl font-bold mb-8 leading-snug transition-opacity duration-300 ${animating ? 'opacity-0' : 'opacity-100'}`}>
          {question.text}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={option.id}
              onClick={() => onAnswer(option)}
              className="w-full p-5 text-left bg-white border border-slate-200 rounded-xl shadow-sm hover:border-blue-500 hover:shadow-md hover:bg-blue-50 transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold mr-3 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  {idx + 1}
                </span>
                <span className="text-slate-700 font-medium text-lg">
                  {option.text}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
