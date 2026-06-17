import { games } from "../data/curriculum";
import type { ProgressState, TeacherInsight } from "../types";

export const getAccuracy = (progress: ProgressState) =>
  progress.gamesPlayed === 0 ? 0 : Math.round((progress.correctAnswers / progress.gamesPlayed) * 100);

export const getSkillInsights = (progress: ProgressState): TeacherInsight[] => {
  const skillSet = Array.from(new Set(games.map((game) => game.skill)));
  return skillSet.map((skill) => {
    const attempts = progress.attempts.filter((attempt) => attempt.skill === skill);
    const correct = attempts.filter((attempt) => attempt.correct).length;
    const accuracy = attempts.length === 0 ? 0 : Math.round((correct / attempts.length) * 100);
    const status: TeacherInsight["status"] =
      attempts.length >= 2 && accuracy >= 80 ? "mastered" : attempts.length > 0 && accuracy >= 50 ? "growing" : "needs-practice";
    return {
      skill,
      played: attempts.length,
      accuracy,
      status,
      recommendation:
        status === "mastered"
          ? `Try a harder ${skill} challenge.`
          : status === "growing"
            ? `Repeat one ${skill} game with fewer hints.`
            : `Begin with a visual ${skill} activity.`,
    };
  });
};

export const getTopicCompletion = (completedGameIds: string[]) =>
  Math.round((completedGameIds.length / games.length) * 100);
