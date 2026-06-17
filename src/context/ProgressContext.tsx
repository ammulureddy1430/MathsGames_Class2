import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { featuredGames } from "../data/curriculum";
import { applyAttempt, loadProgress, saveProgress } from "../lib/storage";
import type { GameAttempt, ProgressState } from "../types";

interface ProgressContextValue {
  progress: ProgressState;
  recordAttempt: (attempt: GameAttempt) => void;
  isComplete: (gameId: string) => boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const dailyGameId = featuredGames[new Date().getDate() % featuredGames.length]?.gameId ?? "number-garden";

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress(dailyGameId));

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      recordAttempt: (attempt) => setProgress((current) => applyAttempt(current, attempt)),
      isComplete: (gameId) => progress.completedGameIds.includes(gameId),
    }),
    [progress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export const useProgress = () => {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside ProgressProvider");
  return value;
};
