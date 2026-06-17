import { AlertCircle, BarChart3, CheckCircle2, Clock3, Lightbulb, Target } from "lucide-react";
import { games, units } from "../data/curriculum";
import { getAccuracy, getSkillInsights, getTopicCompletion } from "../lib/analytics";
import { labels, t } from "../lib/i18n";
import { useProgress } from "../context/ProgressContext";
import type { Locale } from "../types";
import type { ElementType } from "react";

export function TeacherDashboard({ locale }: { locale: Locale }) {
  const { progress } = useProgress();
  const copy = labels[locale];
  const insights = getSkillInsights(progress);
  const weakAreas = insights.filter((insight) => insight.status === "needs-practice").slice(0, 6);
  const mastered = insights.filter((insight) => insight.status === "mastered").length;
  const completion = getTopicCompletion(progress.completedGameIds);

  return (
    <main className="mx-auto max-w-7xl px-4 py-5">
      <section className="rounded-lg bg-white p-5 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-black uppercase text-clay">{copy.teacher}</p>
            <h1 className="text-3xl font-black text-ink sm:text-5xl">{copy.dashboard}</h1>
          </div>
          <div className="rounded-lg bg-lime-50 px-4 py-3 text-right font-black text-ink">
            {completion}% topic completion
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <DashMetric icon={BarChart3} label={copy.accuracy} value={`${getAccuracy(progress)}%`} />
          <DashMetric icon={Target} label={copy.played} value={progress.gamesPlayed} />
          <DashMetric icon={CheckCircle2} label={copy.mastered} value={mastered} />
          <DashMetric icon={Lightbulb} label={copy.hints} value={progress.hintsUsed} />
          <DashMetric icon={Clock3} label="Minutes" value={Math.ceil(progress.timeSpentMs / 60000)} />
        </div>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg bg-white p-4 shadow-soft">
          <h2 className="text-2xl font-black text-ink">{copy.weakAreas}</h2>
          <div className="mt-3 grid gap-2">
            {(weakAreas.length ? weakAreas : insights.slice(0, 6)).map((insight) => (
              <div key={insight.skill} className="rounded-lg bg-orange-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-ink">{insight.skill}</p>
                  <span className="rounded-lg bg-white px-3 py-1 text-sm font-black text-clay">{insight.accuracy}%</span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-600">{insight.recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-4 shadow-soft">
          <h2 className="text-2xl font-black text-ink">{copy.recommendations}</h2>
          <div className="mt-3 grid gap-2">
            {units.slice(0, 10).map((unit) => {
              const unitGames = games.filter((game) => unit.gameIds.includes(game.gameId));
              const complete = unitGames.filter((game) => progress.completedGameIds.includes(game.gameId)).length;
              return (
                <div key={unit.id} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg bg-sky-50 p-3">
                  <div>
                    <p className="font-black text-ink">{t(unit.title, locale)}</p>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
                      <div className="h-full rounded-full bg-meadow" style={{ width: `${(complete / unitGames.length) * 100}%` }} />
                    </div>
                  </div>
                  <span className="text-sm font-black text-ink">{complete}/{unitGames.length}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-lg bg-white p-4 shadow-soft">
        <h2 className="text-2xl font-black text-ink">Learning Analytics</h2>
        <div className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {insights.slice(0, 18).map((insight) => (
            <div key={insight.skill} className="rounded-lg bg-lime-50 p-3">
              <div className="flex items-center gap-2">
                {insight.status === "needs-practice" ? <AlertCircle className="h-5 w-5 text-clay" /> : <CheckCircle2 className="h-5 w-5 text-meadow" />}
                <p className="font-black text-ink">{insight.skill}</p>
              </div>
              <p className="mt-2 text-sm font-bold text-slate-600">
                {insight.played} plays • {insight.accuracy}% accuracy • {insight.status}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function DashMetric({ icon: Icon, label, value }: { icon: ElementType; label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-lime-50 p-4">
      <Icon className="h-6 w-6 text-meadow" />
      <p className="mt-2 text-3xl font-black text-ink">{value}</p>
      <p className="text-xs font-black uppercase text-slate-500">{label}</p>
    </div>
  );
}
