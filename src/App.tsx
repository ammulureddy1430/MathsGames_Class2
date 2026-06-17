import { useState } from "react";
import { Header } from "./components/Header";
import { GameEngine } from "./components/GameEngine";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { WorldMap } from "./components/WorldMap";
import { ProgressProvider } from "./context/ProgressContext";
import type { GameSession, Locale } from "./types";

function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const [mode, setMode] = useState<"learner" | "teacher">("learner");
  const [activeSession, setActiveSession] = useState<GameSession | null>(null);

  return (
    <ProgressProvider>
      <div className="min-h-screen bg-play font-display text-ink">
        <Header
          locale={locale}
          mode={mode}
          onLocaleChange={setLocale}
          onModeChange={(nextMode) => {
            setMode(nextMode);
            setActiveSession(null);
          }}
        />
        {activeSession ? (
          <GameEngine session={activeSession} locale={locale} onExit={() => setActiveSession(null)} />
        ) : mode === "teacher" ? (
          <TeacherDashboard locale={locale} />
        ) : (
          <WorldMap locale={locale} onSelectSession={setActiveSession} />
        )}
      </div>
    </ProgressProvider>
  );
}

export default App;
