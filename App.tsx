import React, { useState, useCallback } from 'react';
import Landing from './components/Landing';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { ScoreState, Option, NormalizedScores, ResultTypeKey } from './types';
import { QUESTIONS, RESULT_PROFILES } from './constants';

const INITIAL_SCORE: ScoreState = {
  financeScore: 0,
  healthScore: 0,
  stabilityScore: 0,
  growthScore: 0,
};

type ViewState = 'landing' | 'quiz' | 'result';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState<ScoreState>(INITIAL_SCORE);

  const startQuiz = useCallback(() => {
    setScore(INITIAL_SCORE);
    setCurrentQuestionIndex(0);
    setView('quiz');
  }, []);

  const handleAnswer = useCallback((option: Option) => {
    // 1. Update Score
    setScore((prev) => ({
      ...prev,
      ageGroup: option.effect.ageGroup ?? prev.ageGroup,
      financeScore: prev.financeScore + (option.effect.financeScore ?? 0),
      healthScore: prev.healthScore + (option.effect.healthScore ?? 0),
      stabilityScore: prev.stabilityScore + (option.effect.stabilityScore ?? 0),
      growthScore: prev.growthScore + (option.effect.growthScore ?? 0),
    }));

    // 2. Advance Question or Show Result
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
      }, 250); // Slight delay for visual feedback
    } else {
      setTimeout(() => {
        setView('result');
      }, 250);
    }
  }, [currentQuestionIndex]);

  const resetApp = useCallback(() => {
    setView('landing');
    setScore(INITIAL_SCORE);
    setCurrentQuestionIndex(0);
  }, []);

  // -- Helper Logic --

  const normalizeScore = (raw: number, maxRaw: number = 15): number => {
    const s = Math.round((raw / maxRaw) * 10);
    if (s < 0) return 0;
    if (s > 10) return 10;
    return s;
  };

  const getLevel = (score: number) => {
    if (score <= 3) return "low";
    if (score <= 6) return "mid";
    return "high";
  };

  const calculateResultType = (normalized: NormalizedScores): ResultTypeKey => {
    const { finance, health, stability, growth } = normalized;

    // Logic from prompt
    const lowCount = [finance, health, stability, growth].filter(x => x <= 3).length;
    
    // 1. Restart
    if (lowCount >= 3) return "restart";

    // 2. Challenge
    if (growth >= 7 && stability <= 6) return "challenge";

    // 3. Good Finance, Bad Health
    if (finance >= 7 && health <= 6) return "goodFinance_badHealth";

    // 4. Bad Finance, Good Health
    if (finance <= 3 && health >= 4) return "badFinance_goodHealth";

    // 5. Stable (Default)
    return "stable";
  };

  // -- Render Logic --

  if (view === 'landing') {
    return <Landing onStart={startQuiz} />;
  }

  if (view === 'quiz') {
    const currentQ = QUESTIONS[currentQuestionIndex];
    return (
      <Quiz 
        question={currentQ} 
        currentStep={currentQuestionIndex + 1} 
        totalSteps={QUESTIONS.length}
        onAnswer={handleAnswer}
      />
    );
  }

  if (view === 'result') {
    // Calculate final metrics
    const normalized: NormalizedScores = {
      finance: normalizeScore(score.financeScore),
      health: normalizeScore(score.healthScore),
      stability: normalizeScore(score.stabilityScore),
      growth: normalizeScore(score.growthScore),
    };
    
    const resultKey = calculateResultType(normalized);
    const profile = RESULT_PROFILES[resultKey];

    return <Result profile={profile} scores={normalized} onReset={resetApp} />;
  }

  return null;
};

export default App;
