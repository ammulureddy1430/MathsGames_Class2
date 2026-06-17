import { motion } from "framer-motion";
import { LockKeyhole, Play, Sparkles } from "lucide-react";
import { games, units, worlds } from "../data/curriculum";
import { useProgress } from "../context/ProgressContext";
import { labels, t } from "../lib/i18n";
import type { GameSession, Locale, Unit, World } from "../types";

interface WorldMapProps {
  locale: Locale;
  onSelectSession: (session: GameSession) => void;
}

const gamesForUnit = (unit: Unit) => games.filter((game) => unit.gameIds.includes(game.gameId));

const pickWorldExamples = (worldUnits: Unit[]) => {
  const perUnitGames = worldUnits.map(gamesForUnit);
  const picked = [];
  const longestUnit = Math.max(...perUnitGames.map((unitGames) => unitGames.length));

  for (let index = 0; index < longestUnit; index += 1) {
    for (const unitGames of perUnitGames) {
      const game = unitGames[index];
      if (game) picked.push(game);
      if (picked.length === 5) return picked;
    }
  }

  return picked;
};

const makeWorldSession = (world: World): GameSession => {
  const worldUnits = units.filter((unit) => world.unitIds.includes(unit.id));
  const worldGames = pickWorldExamples(worldUnits);
  return {
    sessionId: `world-${world.id}`,
    title: world.title,
    subtitle: `${worldGames.length} short activities. Tap, play, and win stars.`,
    games: worldGames,
  };
};

export function WorldMap({ locale, onSelectSession }: WorldMapProps) {
  const { progress, isComplete } = useProgress();
  const copy = labels[locale];
  const dailyWorld = worlds[new Date().getDate() % worlds.length] ?? worlds[0];
  const dailySession = makeWorldSession(dailyWorld);

  return (
    <main className="mx-auto max-w-7xl px-4 py-5">
      <section className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="min-h-[260px] overflow-hidden rounded-lg bg-ink p-5 text-white shadow-soft">
          <div className="grid gap-5 sm:grid-cols-[1fr_220px] sm:items-center">
            <div>
              <p className="text-sm font-black uppercase text-mango">{copy.daily}</p>
              <h1 className="mt-2 text-4xl font-black leading-tight sm:text-6xl">{t(dailyWorld.title, locale)}</h1>
              <p className="mt-3 max-w-xl text-xl font-extrabold text-white/80">{dailySession.subtitle}</p>
              <button
                className="mt-5 inline-flex touch-target items-center gap-2 rounded-lg bg-mango px-5 text-lg font-black text-ink"
                onClick={() => onSelectSession(dailySession)}
              >
                <Play className="h-5 w-5 fill-ink" />
                {copy.start}
              </button>
            </div>
            <motion.div
              className="grid aspect-square place-items-center rounded-full bg-meadow"
              animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <Sparkles className="h-24 w-24 text-white" />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-lg bg-white p-4 shadow-soft">
          <Metric label={copy.played} value={progress.gamesPlayed} />
          <Metric label={copy.coins} value={progress.coins} />
          <Metric label={copy.mastered} value={progress.completedGameIds.length} />
        </div>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {worlds.map((world, worldIndex) => {
          const worldSession = makeWorldSession(world);
          const completed = worldSession.games.filter((game) => isComplete(game.gameId)).length;
          const locked = worldIndex > 0 && progress.completedGameIds.length < worldIndex * 2;
          return (
            <article key={world.id} className="rounded-lg bg-white p-4 shadow-soft">
              <button
                className={`flex min-h-36 w-full touch-target items-center justify-between rounded-lg ${world.color} p-4 text-left text-white transition disabled:bg-slate-300 disabled:text-slate-500`}
                disabled={locked}
                onClick={() => onSelectSession(worldSession)}
                aria-label={locked ? `${t(world.title, locale)} locked` : `Play ${t(world.title, locale)}`}
              >
                <div>
                  <h2 className="text-3xl font-black leading-tight">{t(world.title, locale)}</h2>
                  <p className="mt-1 text-lg font-extrabold text-white/90">{completed}/{worldSession.games.length} activities</p>
                </div>
                {locked && <LockKeyhole className="h-9 w-9" />}
              </button>
            </article>
          );
        })}
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="grid place-items-center rounded-lg bg-lime-50 px-2 py-4 text-center">
      <p className="text-3xl font-black text-ink">{value}</p>
      <p className="text-xs font-black uppercase text-slate-500">{label}</p>
    </div>
  );
}
