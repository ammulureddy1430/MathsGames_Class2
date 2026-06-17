export type Locale = "en" | "te";

export type InteractionType =
  | "tap"
  | "drag"
  | "drop"
  | "match"
  | "swipe"
  | "sort"
  | "group"
  | "number-line";

export type GameMode =
  | "counting"
  | "choice"
  | "place-value"
  | "comparison"
  | "number-line"
  | "grouping"
  | "measurement"
  | "routine"
  | "money"
  | "shape"
  | "data";

export interface LocalizedText {
  en: string;
  te: string;
}

export interface GameContent {
  gameId: string;
  title: LocalizedText;
  unitId: number;
  worldId: string;
  skill: string;
  difficulty: 1 | 2 | 3;
  mode: GameMode;
  interaction: InteractionType;
  instruction: LocalizedText;
  question: string;
  answer: number | string;
  options: Array<number | string>;
  visualModel: string;
  rewardCoins: number;
}

export interface GameSession {
  sessionId: string;
  title: LocalizedText;
  subtitle: string;
  games: GameContent[];
}

export interface Unit {
  id: number;
  title: LocalizedText;
  skills: string[];
  topics: string[];
  examples: string[];
  gameIds: string[];
}

export interface World {
  id: string;
  title: LocalizedText;
  color: string;
  unitIds: number[];
}

export interface GameAttempt {
  gameId: string;
  skill: string;
  correct: boolean;
  hintsUsed: number;
  timeMs: number;
  playedAt: string;
  coins: number;
}

export interface ProgressState {
  gamesPlayed: number;
  correctAnswers: number;
  hintsUsed: number;
  coins: number;
  stars: number;
  timeSpentMs: number;
  completedGameIds: string[];
  attempts: GameAttempt[];
  dailyChallengeDate: string;
  dailyChallengeGameId: string;
}

export interface TeacherInsight {
  skill: string;
  played: number;
  accuracy: number;
  status: "needs-practice" | "growing" | "mastered";
  recommendation: string;
}
