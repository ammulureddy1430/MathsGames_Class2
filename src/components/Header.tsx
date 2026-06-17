import { BarChart3, Coins, Globe2, GraduationCap, Star, UserRound } from "lucide-react";
import type { Locale } from "../types";
import { labels } from "../lib/i18n";
import { useProgress } from "../context/ProgressContext";
import { getAccuracy } from "../lib/analytics";

interface HeaderProps {
  locale: Locale;
  mode: "learner" | "teacher";
  onLocaleChange: (locale: Locale) => void;
  onModeChange: (mode: "learner" | "teacher") => void;
}

export function Header({ locale, mode, onLocaleChange, onModeChange }: HeaderProps) {
  const { progress } = useProgress();
  const copy = labels[locale];

  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button className="flex touch-target items-center gap-3 rounded-lg text-left" onClick={() => onModeChange("learner")}>
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-meadow text-white shadow-soft">
            <Star className="h-7 w-7 fill-white" />
          </span>
          <span>
            <span className="block text-xl font-black leading-tight text-ink sm:text-2xl">{copy.appName}</span>
            <span className="block text-sm font-extrabold text-clay">{copy.className}</span>
          </span>
        </button>

        <nav className="flex items-center gap-2">
          <button
            className={`touch-target rounded-lg px-3 text-sm font-black ${mode === "learner" ? "bg-ink text-white" : "bg-white text-ink"}`}
            onClick={() => onModeChange("learner")}
            aria-pressed={mode === "learner"}
          >
            <UserRound className="mx-auto h-5 w-5" />
            <span className="sr-only">{copy.learner}</span>
          </button>
          <button
            className={`touch-target rounded-lg px-3 text-sm font-black ${mode === "teacher" ? "bg-ink text-white" : "bg-white text-ink"}`}
            onClick={() => onModeChange("teacher")}
            aria-pressed={mode === "teacher"}
          >
            <GraduationCap className="mx-auto h-5 w-5" />
            <span className="sr-only">{copy.teacher}</span>
          </button>
          <button
            className="touch-target rounded-lg bg-white px-3 text-ink shadow-sm"
            onClick={() => onLocaleChange(locale === "en" ? "te" : "en")}
            aria-label="Change language"
          >
            <Globe2 className="mx-auto h-5 w-5" />
          </button>
        </nav>

        <div className="grid w-full grid-cols-3 gap-2 text-center sm:w-auto sm:min-w-80">
          <div className="rounded-lg bg-white px-3 py-2 shadow-sm">
            <Coins className="mx-auto h-5 w-5 text-mango" />
            <p className="text-lg font-black">{progress.coins}</p>
          </div>
          <div className="rounded-lg bg-white px-3 py-2 shadow-sm">
            <Star className="mx-auto h-5 w-5 fill-mango text-mango" />
            <p className="text-lg font-black">{progress.stars}</p>
          </div>
          <div className="rounded-lg bg-white px-3 py-2 shadow-sm">
            <BarChart3 className="mx-auto h-5 w-5 text-meadow" />
            <p className="text-lg font-black">{getAccuracy(progress)}%</p>
          </div>
        </div>
      </div>
    </header>
  );
}
