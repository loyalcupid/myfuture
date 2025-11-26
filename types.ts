export interface ScoreState {
  ageGroup?: "20s" | "30s" | "40s" | "50plus";
  financeScore: number;
  healthScore: number;
  stabilityScore: number;
  growthScore: number;
}

export interface OptionEffect {
  ageGroup?: "20s" | "30s" | "40s" | "50plus";
  financeScore?: number;
  healthScore?: number;
  stabilityScore?: number;
  growthScore?: number;
}

export interface Option {
  id: string;
  text: string;
  effect: OptionEffect;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

export type ResultTypeKey = "stable" | "badFinance_goodHealth" | "goodFinance_badHealth" | "challenge" | "restart";

export interface ResultProfile {
  key: ResultTypeKey;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
}

export interface NormalizedScores {
  finance: number;
  health: number;
  stability: number;
  growth: number;
}
