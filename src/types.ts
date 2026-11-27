export type ViewId = 'home' | 'video' | 'quiz' | 'games' | 'match' | 'box';

export type KyaPose = 'idle' | 'pray' | 'zikir' | 'celebrate' | 'quiet' | 'khusyuk' | 'sit';

export interface ZikirItem {
  id: string;
  arabic: string;
  latin: string;
  meaning: string;
  category: string;
  ttsText: string;
}

export interface AdabItem {
  id: string;
  title: string;
  detail: string;
}

export interface StoryScene {
  id: number;
  title: string;
  shortTitle: string;
  narration: string;
  durationSec: number;
  pose: KyaPose;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  hint: string;
}

export interface ProgressStats {
  videoCompleted: boolean;
  quizBest: number;
  matchBestCount: number;
  boxOpenedCount: number;
}
