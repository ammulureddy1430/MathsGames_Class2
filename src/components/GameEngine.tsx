import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, HelpCircle, Home, LockKeyhole, MonitorSmartphone, ShieldCheck, Trophy, Volume2, VolumeX } from "lucide-react";
import type { GameContent, GameSession, Locale } from "../types";
import { labels, t } from "../lib/i18n";
import { isSpeechActive, playTone, speak, stopSpeech } from "../lib/audio";
import { useProgress } from "../context/ProgressContext";
import { GameVisual } from "./GameVisual";
import { RewardBurst } from "./RewardBurst";

interface GameEngineProps {
  session: GameSession;
  locale: Locale;
  onExit: () => void;
}

const shuffle = <T,>(items: T[]) =>
  [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((left, right) => left.sort - right.sort)
    .map(({ item }) => item);

const uniqueOptions = (options: Array<number | string>) => Array.from(new Set(options.map(String))).map((item) => (Number.isNaN(Number(item)) ? item : Number(item)));

const withOptions = (answer: number | string, nearby: Array<number | string>) => uniqueOptions([answer, ...nearby]).slice(0, 4);

const digitalPrompts: Record<string, { question: string; answer: string; options: string[] }> = {
  "device-explorer": { question: "Tap the tablet picture", answer: "Tablet", options: ["Tablet", "Ask teacher", "Password safe"] },
  "smart-screen-adventure": { question: "Tap the screen picture", answer: "Screen", options: ["Screen", "Ask teacher", "Password safe"] },
  "click-and-learn": { question: "Tap the ask teacher picture", answer: "Ask teacher", options: ["Tablet", "Ask teacher", "Password safe"] },
  "digital-detective": { question: "Tap the password safe picture", answer: "Password safe", options: ["Tablet", "Ask teacher", "Password safe"] },
};

const digitalOptionIcons = {
  Screen: MonitorSmartphone,
  Tablet: MonitorSmartphone,
  "Ask teacher": ShieldCheck,
  "Password safe": LockKeyhole,
};

const timePrompts: Record<string, { question: string; answer: string; options: string[] }> = {
  "time-town": { question: "Tap the time for breakfast", answer: "Morning", options: ["Morning", "Night", "Afternoon"] },
  "clock-adventure": { question: "Tap the time for school", answer: "Morning", options: ["Morning", "Night", "Midnight"] },
  "daily-routine-match": { question: "Tap the time for sleeping", answer: "Night", options: ["Morning", "Night", "Afternoon"] },
  "day-and-night-challenge": { question: "Tap the time for stars", answer: "Night", options: ["Morning", "Night", "Afternoon"] },
};

const moneyPrompts: Record<string, { question: string; answer: string; options: string[] }> = {
  "toy-shop": { question: "Tap coins for Rs 10", answer: "Rs 10", options: ["Rs 10", "Rs 5", "Rs 20", "Rs 50"] },
  "coin-match": { question: "Tap coins for Rs 15", answer: "Rs 15", options: ["Rs 15", "Rs 5", "Rs 20", "Rs 50"] },
  "shopping-adventure": { question: "Tap coins for Rs 20", answer: "Rs 20", options: ["Rs 20", "Rs 10", "Rs 30", "Rs 50"] },
  "market-challenge": { question: "Tap coins for Rs 25", answer: "Rs 25", options: ["Rs 25", "Rs 5", "Rs 20", "Rs 50"] },
};

const shapePrompts: Record<string, { question: string; answer: string; options: string[] }> = {
  "shape-hunt": { question: "Tap the circle picture", answer: "Picture A", options: ["Picture A", "Picture B", "Picture C", "Picture D"] },
  "shape-puzzle": { question: "Tap the triangle picture", answer: "Picture C", options: ["Picture A", "Picture B", "Picture C", "Picture D"] },
  "build-the-city": { question: "Tap the rectangle picture", answer: "Picture D", options: ["Picture A", "Picture B", "Picture C", "Picture D"] },
  "shape-match": { question: "Tap the square picture", answer: "Picture B", options: ["Picture A", "Picture B", "Picture C", "Picture D"] },
};

const dataPrompts: Record<string, { question: string; answer: string; options: string[] }> = {
  "fruit-survey": { question: "Tap the fruit with most votes", answer: "Mango", options: ["Mango", "Guava", "Banana"] },
  "animal-count": { question: "Tap the animal counted most", answer: "Cat", options: ["Cat", "Dog", "Cow"] },
  "graph-builder": { question: "Tap the fruit with least votes", answer: "Guava", options: ["Mango", "Guava", "Banana"] },
  "data-detective": { question: "Tap the animal counted least", answer: "Cow", options: ["Cat", "Dog", "Cow"] },
};

const subtractionStories: Record<string, { item: string; action: string }> = {
  "jungle-adventure": { item: "animals", action: "walk away" },
  "balloon-pop": { item: "balloons", action: "pop" },
  "birds-fly-away": { item: "birds", action: "fly away" },
  "remove-the-toys": { item: "toys", action: "are removed" },
  "number-rescue": { item: "stars", action: "are rescued" },
  "rocket-subtraction": { item: "rockets", action: "blast off" },
  "missing-objects": { item: "objects", action: "go missing" },
  "subtraction-quest": { item: "treasures", action: "are taken" },
};

const createRound = (game: GameContent, roundIndex: number): GameContent => {
  const step = roundIndex + game.difficulty;
  const seed = game.unitId * 7 + roundIndex * 3;

  if (game.mode === "counting") {
    const answer = 4 + ((seed + roundIndex) % 13);
    return { ...game, question: `How many fruits are there?`, answer, options: withOptions(answer, [answer - 1, answer + 1, answer + 2]) };
  }

  if (game.mode === "place-value") {
    const answer = game.unitId === 3 ? 200 + seed * 3 : 30 + seed + step;
    return { ...game, question: `Build ${answer}`, answer, options: withOptions(answer, [answer - 10, answer + 10, answer + 1]) };
  }

  if (game.mode === "comparison") {
    const left = 210 + seed * 4;
    const right = roundIndex % 3 === 0 ? left : left - 18 + roundIndex * 9;
    const answer = left > right ? ">" : left < right ? "<" : "=";
    return { ...game, question: `${left} __ ${right}`, answer, options: [">", "<", "="] };
  }

  if (game.mode === "number-line") {
    const first = 9 + seed;
    const second = 2 + roundIndex;
    const answer = first + second;
    return { ...game, question: `${first} + ${second}`, answer, options: withOptions(answer, [answer - 1, answer + 1, answer + 2]) };
  }

  if (game.mode === "grouping") {
    const groups = 2 + (roundIndex % 4);
    const each = game.unitId === 13 ? 4 : 3 + game.difficulty;
    const answer = game.unitId === 13 ? each : groups * each;
    const question = game.unitId === 13 ? `Share ${groups * each} into ${groups} groups` : `${groups} groups of ${each}`;
    return { ...game, question, answer, options: withOptions(answer, [answer - 1, answer + 2, answer + 4]) };
  }

  if (game.unitId === 7 || game.unitId === 8) {
    const story = subtractionStories[game.gameId] ?? subtractionStories["subtraction-quest"];
    const start = game.unitId === 8 ? 80 + seed : 20 + seed;
    const taken = 3 + roundIndex + game.difficulty;
    const answer = start - taken;
    const question = `${start} ${story.item} - ${taken} ${story.action}. How many left?`;
    return { ...game, question, answer, options: withOptions(answer, [answer - 1, answer + 2, answer + 4]) };
  }

  if (game.mode === "measurement") {
    if (game.unitId === 14) {
      const answer = roundIndex % 2 === 0 ? "Picture A" : "Picture B";
      return { ...game, question: roundIndex % 2 === 0 ? "Tap the longer road" : "Tap the shorter road", answer, options: ["Picture A", "Picture B", "Same"] };
    }
    if (game.unitId === 15) {
      const answer = roundIndex % 2 === 0 ? "Picture A" : "Picture B";
      return { ...game, question: roundIndex % 2 === 0 ? "Tap the heavier basket" : "Tap the lighter bag", answer, options: ["Picture A", "Picture B", "Same"] };
    }
    const answer = roundIndex % 2 === 0 ? "Picture A" : "Picture B";
    return { ...game, question: roundIndex % 2 === 0 ? "Tap the glass with more water" : "Tap the bottle with less water", answer, options: ["Picture A", "Picture B", "Same"] };
  }

  if (game.mode === "routine") {
    const prompt = game.unitId === 9 ? digitalPrompts[game.gameId] : timePrompts[game.gameId];
    return { ...game, ...(prompt ?? timePrompts["time-town"]) };
  }

  if (game.unitId === 11 || game.unitId === 12) {
    const left = game.unitId === 12 ? 12 + roundIndex : 2 + ((roundIndex + game.difficulty) % 8);
    const right = game.unitId === 12 ? 2 + game.difficulty : 2 + (roundIndex % 5);
    const answer = left * right;
    return { ...game, question: `${left} x ${right}`, answer, options: withOptions(answer, [answer - right, answer + right, answer + 2]) };
  }

  if (game.mode === "money") {
    return { ...game, ...(moneyPrompts[game.gameId] ?? moneyPrompts["toy-shop"]) };
  }

  if (game.mode === "shape") {
    return { ...game, ...(shapePrompts[game.gameId] ?? shapePrompts["shape-hunt"]) };
  }

  if (game.mode === "data") {
    return { ...game, ...(dataPrompts[game.gameId] ?? dataPrompts["fruit-survey"]) };
  }

  const minuend = 42 + seed;
  const subtrahend = 5 + roundIndex;
  const answer = minuend - subtrahend;
  return { ...game, question: `${minuend} - ${subtrahend}`, answer, options: withOptions(answer, [answer - 1, answer + 1, answer + 3]) };
};

const getMission = (game: GameContent) => {
  if (game.mode === "counting") return "Count the picture. Then tap the matching number.";
  if (game.mode === "place-value") return "Look at hundreds, tens, and ones. Tap the number you built.";
  if (game.mode === "comparison") return "Compare both numbers. Tap >, <, or =.";
  if (game.mode === "number-line") return "Jump on the number line. Tap where you land.";
  if (game.mode === "grouping") return "Look at the groups. Tap the total or share.";
  if (game.unitId === 7 || game.unitId === 8) return "Look at what is taken away. Tap how many are left.";
  if (game.mode === "measurement") return "Look at both pictures. Tap Picture A or Picture B.";
  if (game.mode === "routine") return game.unitId === 9 ? "Look at the pictures. Tap the matching picture name." : "Look at the day pictures. Tap the correct time.";
  if (game.mode === "money") return "Look at the price. Tap the matching rupees.";
  if (game.mode === "shape") return "Look at the shapes. Tap the named shape.";
  if (game.mode === "data") return "Read the chart. Tap the matching answer.";
  return "Solve the question. Tap the correct answer.";
};

const getHint = (game: GameContent, hintCount: number) => {
  const question = game.question.toLowerCase();
  const answer = String(game.answer);

  if (game.mode === "counting") return "Touch each fruit with your eyes and count slowly from 1.";
  if (game.mode === "place-value") return "Read the blocks as hundreds, tens, and ones.";
  if (game.mode === "comparison") return "Look at the hundreds first. If they are same, look at tens.";
  if (game.mode === "number-line") return "Start with the first number, then add the jump number.";
  if (game.mode === "grouping") return question.includes("share") ? "Each group should get the same number." : "Count how many are in one group, then add each group.";
  if (game.unitId === 7 || game.unitId === 8) {
    const [start = "0", taken = "0"] = game.question.match(/\d+/g) ?? [];
    return `Subtraction means take away. Start with ${start}, remove ${taken}, then count what is left.`;
  }
  if (game.mode === "measurement") {
    if (question.includes("longer")) return "Longer means the bar that stretches farther.";
    if (question.includes("shorter")) return "Shorter means the bar that is smaller.";
    if (question.includes("heavier")) return "Heavier is the bigger basket.";
    if (question.includes("lighter")) return "Lighter is the smaller basket.";
    if (question.includes("more")) return "More water means the glass is filled higher.";
    return "Less water means the glass is filled lower.";
  }
  if (game.mode === "routine") return game.unitId === 9 ? "Choose the answer that has the same name as the picture." : "Think about when this happens in your day.";
  if (game.mode === "money") return "Match the rupees written on the price card.";
  if (game.mode === "shape") {
    if (question.includes("circle")) return "A circle is fully round with no corners.";
    if (question.includes("triangle")) return "A triangle has 3 sides.";
    if (question.includes("rectangle")) return "A rectangle is longer than it is tall.";
    return "A square has 4 equal sides.";
  }
  if (game.mode === "data") return question.includes("least") ? "Least means the smallest bar or number." : "Most means the tallest bar or biggest number.";

  if (hintCount > 1) return `Try the answer closest to ${answer}.`;
  return "Work it out one step at a time.";
};

export function GameEngine({ session, locale, onExit }: GameEngineProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [roundIndex, setRoundIndex] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [roundHints, setRoundHints] = useState(0);
  const [hintText, setHintText] = useState("");
  const [totalHints, setTotalHints] = useState(0);
  const [correctRounds, setCorrectRounds] = useState(0);
  const [roundStartedAt, setRoundStartedAt] = useState(() => Date.now());
  const [finished, setFinished] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const voiceTokenRef = useRef(0);
  const voiceTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const { recordAttempt } = useProgress();
  const copy = labels[locale];
  const roundCount = Math.max(session.games.length, 1);
  const sourceGame = session.games[roundIndex % session.games.length];
  const round = useMemo(() => createRound(sourceGame, roundIndex), [sourceGame, roundIndex]);
  const shuffledOptions = useMemo(() => shuffle(round.options), [round]);
  const mission = getMission(round);
  const showLearningVisual = round.mode !== "choice" || round.unitId === 7 || round.unitId === 8;

  const playVoice = useCallback(
    (message: string) => {
      const voiceToken = voiceTokenRef.current + 1;
      voiceTokenRef.current = voiceToken;
      const markStopped = () => {
        if (voiceTokenRef.current === voiceToken) setVoicePlaying(false);
      };
      if (voiceTimerRef.current) window.clearTimeout(voiceTimerRef.current);
      stopSpeech();
      setVoicePlaying(false);
      voiceTimerRef.current = window.setTimeout(() => {
        if (voiceTokenRef.current !== voiceToken) return;
        const utterance = speak(message, locale, { onEnd: markStopped, onError: markStopped });
        setVoicePlaying(Boolean(utterance));
      }, 120);
    },
    [locale],
  );

  const stopVoice = useCallback(() => {
    voiceTokenRef.current += 1;
    if (voiceTimerRef.current) window.clearTimeout(voiceTimerRef.current);
    voiceTimerRef.current = null;
    stopSpeech();
    setVoicePlaying(false);
  }, []);

  useEffect(() => {
    if (hasStarted && !finished && !voiceMuted) playVoice(`${t(round.title, locale)}. Round ${roundIndex + 1}. ${mission} ${round.question}`);
  }, [finished, hasStarted, locale, mission, playVoice, round, roundIndex, voiceMuted]);

  useEffect(() => stopVoice, [stopVoice]);

  const startGame = () => {
    setHasStarted(true);
    setRoundStartedAt(Date.now());
    playVoice(`${t(session.title, locale)}. ${session.subtitle}. ${mission}`);
  };

  const choose = (option: string | number) => {
    if (feedback === "correct" || finished) return;
    const correct = String(option) === String(round.answer);
    setFeedback(correct ? "correct" : "wrong");
    playTone(correct ? "correct" : "wrong");
    recordAttempt({
      gameId: round.gameId,
      skill: round.skill,
      correct,
      hintsUsed: roundHints,
      timeMs: Date.now() - roundStartedAt,
      playedAt: new Date().toISOString(),
      coins: correct ? round.rewardCoins : 0,
    });
    if (correct) {
      setCorrectRounds((value) => value + 1);
      window.setTimeout(() => playTone("coin"), 280);
    }
  };

  const nextRound = () => {
    if (roundIndex === roundCount - 1) {
      setFinished(true);
      playVoice(`Game complete. ${correctRounds + 1} stars.`);
      return;
    }
    setRoundIndex((value) => value + 1);
    setRoundHints(0);
    setHintText("");
    setFeedback("idle");
    setRoundStartedAt(Date.now());
  };

  const requestHint = () => {
    const nextHintCount = roundHints + 1;
    const nextHint = getHint(round, nextHintCount);
    setRoundHints(nextHintCount);
    setTotalHints((value) => value + 1);
    setHintText(nextHint);
    playVoice(`${copy.hint}. ${nextHint}`);
  };

  const toggleVoice = () => {
    if (voicePlaying || isSpeechActive()) {
      setVoiceMuted(true);
      stopVoice();
      return;
    }
    setVoiceMuted(false);
    playVoice(`${mission} ${round.question}`);
  };

  if (!hasStarted) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-5">
        <div className="rounded-lg bg-white p-5 text-center shadow-soft">
          <p className="text-sm font-black uppercase text-clay">{roundCount} activities inside</p>
          <h1 className="mt-2 text-4xl font-black text-ink sm:text-6xl">{t(session.title, locale)}</h1>
          {showLearningVisual && (
            <div className="mx-auto mt-5 max-w-2xl rounded-lg bg-lime-50 p-4">
              <GameVisual game={round} />
            </div>
          )}
          <p className="mx-auto mt-5 max-w-2xl text-2xl font-black text-ink">{session.subtitle}</p>
          <p className="mt-2 text-lg font-extrabold text-slate-600">Play {roundCount} rounds. Each round is a different activity. No typing needed.</p>
          <button className="mt-5 inline-flex touch-target items-center gap-2 rounded-lg bg-mango px-6 text-2xl font-black text-ink shadow-sm" onClick={startGame}>
            <ArrowRight className="h-7 w-7" />
            {copy.start}
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="relative mx-auto max-w-4xl px-4 py-5">
        <RewardBurst active />
        <div className="rounded-lg bg-white p-6 text-center shadow-soft">
          <Trophy className="mx-auto h-24 w-24 fill-mango text-mango" />
          <h1 className="mt-3 text-4xl font-black text-ink sm:text-6xl">Game Complete</h1>
          <p className="mt-3 text-2xl font-black text-meadow">{correctRounds} / {roundCount} stars</p>
          <p className="mt-2 text-lg font-extrabold text-slate-600">Hints used: {totalHints}</p>
          <button className="mt-6 inline-flex touch-target items-center gap-2 rounded-lg bg-ink px-6 text-xl font-black text-white" onClick={onExit}>
            <Home className="h-6 w-6" />
            {copy.worlds}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative mx-auto max-w-4xl px-4 py-5">
      <RewardBurst active={feedback === "correct"} />
      <div className="rounded-lg bg-white p-4 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-black uppercase text-clay">Activity {roundIndex + 1} of {roundCount}</p>
            <h1 className="text-2xl font-black text-ink sm:text-4xl">{t(round.title, locale)}</h1>
            <p className="mt-2 text-lg font-extrabold text-slate-600">{mission}</p>
          </div>
          <button className="touch-target rounded-lg bg-sky-100 text-ink" onClick={toggleVoice} aria-label={voicePlaying ? "Stop voice guidance" : "Play voice guidance"}>
            {voicePlaying ? <VolumeX className="mx-auto h-6 w-6" /> : <Volume2 className="mx-auto h-6 w-6" />}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.from({ length: roundCount }).map((_, index) => (
            <span key={index} className={`h-3 min-w-8 flex-1 rounded-full ${index < roundIndex ? "bg-meadow" : index === roundIndex ? "bg-mango" : "bg-slate-200"}`} />
          ))}
        </div>
        <p className="mt-4 rounded-lg bg-ink px-4 py-3 text-center text-3xl font-black text-white">{round.question}</p>
        {showLearningVisual && (
          <div className="mt-4 rounded-lg bg-lime-50 p-4">
            <GameVisual game={round} />
          </div>
        )}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {shuffledOptions.map((option) => {
            const optionText = String(option);
            const OptionIcon = round.unitId === 9 ? digitalOptionIcons[optionText as keyof typeof digitalOptionIcons] : undefined;
            return (
              <motion.button
                key={optionText}
                className="touch-target flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg bg-mango px-4 py-5 text-3xl font-black text-ink shadow-sm focus:outline-none focus:ring-4 focus:ring-ink/30 disabled:opacity-60"
                whileTap={{ scale: 0.94 }}
                whileHover={{ y: -3 }}
                onClick={() => choose(option)}
                disabled={feedback === "correct"}
              >
                {OptionIcon && <OptionIcon className="h-10 w-10" />}
                <span>{option}</span>
              </motion.button>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <button className="touch-target rounded-lg bg-sky-100 px-4 font-black text-ink" onClick={requestHint} disabled={feedback === "correct"}>
            <HelpCircle className="inline h-5 w-5" /> {copy.hint}
          </button>
          {feedback === "correct" ? (
            <button className="inline-flex touch-target items-center gap-2 rounded-lg bg-meadow px-4 font-black text-white" onClick={nextRound}>
              {roundIndex === roundCount - 1 ? "Finish" : "Next activity"} <ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <button className="touch-target rounded-lg bg-slate-100 px-4 font-black text-ink" onClick={onExit}>
              {copy.worlds}
            </button>
          )}
        </div>
        <div aria-live="polite" className={`mt-4 min-h-14 rounded-lg px-4 py-3 text-center text-xl font-black ${feedback === "correct" ? "bg-green-100 text-green-700" : feedback === "wrong" ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-500"}`}>
          {feedback === "correct" ? (
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-6 w-6" /> {copy.correct} Tap next.</span>
          ) : hintText ? (
            <span className="inline-flex items-center gap-2"><HelpCircle className="h-6 w-6" /> {hintText}</span>
          ) : feedback === "wrong" ? (
            `${copy.wrong} Try another answer.`
          ) : (
            "Choose one answer to play this round."
          )}
        </div>
      </div>
    </section>
  );
}
