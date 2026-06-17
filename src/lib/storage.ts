import type { GameAttempt, ProgressState } from "../types";

const STORAGE_KEY = "pehchaan-class-2-math-progress-v1";

const todayKey = () => new Date().toISOString().slice(0, 10);

export const createInitialProgress = (dailyChallengeGameId = "number-garden"): ProgressState => ({
  gamesPlayed: 0,
  correctAnswers: 0,
  hintsUsed: 0,
  coins: 0,
  stars: 0,
  timeSpentMs: 0,
  completedGameIds: [],
  attempts: [],
  dailyChallengeDate: todayKey(),
  dailyChallengeGameId,
});

export const loadProgress = (dailyChallengeGameId: string): ProgressState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createInitialProgress(dailyChallengeGameId);
    const parsed = JSON.parse(saved) as ProgressState;
    return parsed.dailyChallengeDate === todayKey()
      ? parsed
      : { ...parsed, dailyChallengeDate: todayKey(), dailyChallengeGameId };
  } catch {
    return createInitialProgress(dailyChallengeGameId);
  }
};

export const saveProgress = (progress: ProgressState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const applyAttempt = (progress: ProgressState, attempt: GameAttempt): ProgressState => {
  const completedGameIds = attempt.correct
    ? Array.from(new Set([...progress.completedGameIds, attempt.gameId]))
    : progress.completedGameIds;
  return {
    ...progress,
    gamesPlayed: progress.gamesPlayed + 1,
    correctAnswers: progress.correctAnswers + (attempt.correct ? 1 : 0),
    hintsUsed: progress.hintsUsed + attempt.hintsUsed,
    coins: progress.coins + attempt.coins,
    stars: progress.stars + (attempt.correct ? 1 : 0),
    timeSpentMs: progress.timeSpentMs + attempt.timeMs,
    completedGameIds,
    attempts: [attempt, ...progress.attempts].slice(0, 80),
  };
};
