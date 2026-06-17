import { motion } from "framer-motion";
import { Apple, BookOpen, Circle, Cuboid, Equal, LockKeyhole, MonitorSmartphone, Moon, ShieldCheck, Sun, Triangle } from "lucide-react";
import type { GameContent } from "../types";

export function GameVisual({ game }: { game: GameContent }) {
  if (game.mode === "counting") {
    const count = Number(game.answer);
    return (
      <div className="grid grid-cols-5 gap-2" aria-label={`${count} objects`}>
        {Array.from({ length: Math.min(count, 15) }).map((_, index) => (
          <motion.div
            key={index}
            className="grid aspect-square place-items-center rounded-lg bg-red-100"
            initial={{ scale: 0.8, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: index * 0.025 }}
          >
            <Apple className="h-8 w-8 fill-red-400 text-red-500" />
          </motion.div>
        ))}
      </div>
    );
  }

  if (game.mode === "place-value") {
    const value = Number(game.answer);
    const hundreds = Math.floor(value / 100);
    const tens = Math.floor((value % 100) / 10);
    const ones = value % 10;
    return (
      <div className="grid grid-cols-3 gap-3 text-center">
        {[
          ["H", hundreds, "bg-lotus"],
          ["T", tens, "bg-skyplay"],
          ["O", ones, "bg-mango"],
        ].map(([label, amount, color]) => (
          <div key={label} className="rounded-lg bg-white p-3 shadow-sm">
            <p className="text-sm font-black text-slate-500">{label}</p>
            <div className={`mx-auto mt-2 grid h-20 w-20 place-items-center rounded-lg ${color} text-3xl font-black text-white`}>
              {amount}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (game.mode === "comparison") {
    const [left = "428", right = "398"] = game.question.match(/\d+/g) ?? [];
    return (
      <div className="flex items-center justify-center gap-4 text-4xl font-black">
        <span className="rounded-lg bg-sky-100 px-5 py-4">{left}</span>
        <Equal className="h-10 w-10 text-clay" />
        <span className="rounded-lg bg-orange-100 px-5 py-4">{right}</span>
      </div>
    );
  }

  if (game.mode === "number-line") {
    const [start = "0", jump = "0"] = game.question.match(/\d+/g) ?? [];

    return (
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <div className="grid grid-cols-3 items-center gap-3 text-center">
          <NumberLineCard label="Start" value={start} tone="bg-skyplay" />
          <div className="rounded-lg bg-lime-50 px-3 py-4">
            <p className="text-sm font-black uppercase text-slate-500">Jump</p>
            <p className="text-3xl font-black text-ink">+{jump}</p>
          </div>
          <NumberLineCard label="Find" value="?" tone="bg-meadow" />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-skyplay" />
          <span className="h-2 flex-1 rounded-full bg-slate-200" />
          <span className="h-4 w-4 rounded-full bg-meadow" />
        </div>
      </div>
    );
  }

  if (game.mode === "grouping") {
    const groupsMatch = game.question.match(/(\d+) groups of (\d+)/);
    const shareMatch = game.question.match(/Share (\d+) into (\d+) groups/);
    const groupCount = groupsMatch ? Number(groupsMatch[1]) : shareMatch ? Number(shareMatch[2]) : 3;
    const itemCount = groupsMatch ? Number(groupsMatch[2]) : shareMatch ? Math.floor(Number(shareMatch[1]) / Number(shareMatch[2])) : 4;

    return (
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(groupCount, 4)}, minmax(0, 1fr))` }}>
        {Array.from({ length: Math.min(groupCount, 4) }).map((_, groupIndex) => (
          <div key={groupIndex} className="rounded-lg bg-white p-3 text-center shadow-sm">
            <p className="mb-2 text-xs font-black uppercase text-slate-500">Group {groupIndex + 1}</p>
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: Math.min(itemCount, 8) }).map((_, itemIndex) => (
                <motion.span
                  key={itemIndex}
                  className="mx-auto h-6 w-6 rounded-full bg-berry"
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: (groupIndex * itemCount + itemIndex) * 0.025 }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (game.unitId === 7 || game.unitId === 8) {
    const [start = "0", taken = "0"] = game.question.match(/\d+/g) ?? [];
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        <SubtractionCard label="Start" value={start} tone="bg-skyplay" />
        <SubtractionCard label="Take away" value={taken} tone="bg-clay" />
        <SubtractionCard label="Left" value="?" tone="bg-meadow" />
      </div>
    );
  }

  if (game.mode === "measurement") {
    if (game.unitId === 14) {
      return (
        <div className="grid grid-cols-2 gap-4">
          <MeasureCard label="A" color="bg-skyplay" width="w-11/12" />
          <MeasureCard label="B" color="bg-mango" width="w-5/12" />
        </div>
      );
    }

    if (game.unitId === 15) {
      return (
        <div className="grid grid-cols-2 gap-4">
          <WeightCard label="A" size="h-24 w-24" />
          <WeightCard label="B" size="h-14 w-14" />
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 gap-4">
        <LiquidCard label="A" fill="h-5/6" />
        <LiquidCard label="B" fill="h-1/4" />
      </div>
    );
  }

  if (game.mode === "routine") {
    if (game.unitId === 9) {
      const screenLabel = game.gameId === "smart-screen-adventure" ? "Screen" : "Tablet";
      const cards = [
        { label: screenLabel, icon: MonitorSmartphone, color: "text-skyplay" },
        { label: "Ask teacher", icon: ShieldCheck, color: "text-meadow" },
        { label: "Password safe", icon: LockKeyhole, color: "text-clay" },
      ];
      return <IconCards cards={cards} />;
    }

    const cards = [
      { label: "Morning", icon: Sun, color: "text-mango" },
      { label: "School", icon: BookOpen, color: "text-skyplay" },
      { label: "Night", icon: Moon, color: "text-lotus" },
    ];
    return <IconCards cards={cards} />;
  }

  if (game.mode === "money") {
    const price = game.question.match(/Rs \d+/)?.[0] ?? String(game.answer);
    return (
      <div className="rounded-lg bg-white p-4 text-center shadow-sm">
        <p className="text-sm font-black uppercase text-slate-500">Toy price</p>
        <div className="mx-auto mt-3 grid h-24 w-32 place-items-center rounded-lg bg-mango text-4xl font-black text-ink">{price}</div>
        <p className="mt-3 text-sm font-extrabold text-slate-600">Choose the same rupees.</p>
      </div>
    );
  }

  if (game.mode === "shape") {
    return (
      <div className="grid grid-cols-4 gap-3 text-center">
        <ShapeCard label="Picture A" icon={Circle} color="text-berry" />
        <ShapeCard label="Picture B" icon={Cuboid} color="text-skyplay" />
        <ShapeCard label="Picture C" icon={Triangle} color="text-meadow" />
        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="mb-2 text-sm font-black text-slate-500">Picture D</p>
          <div className="mx-auto h-12 w-20 rounded-md bg-mango" />
        </div>
      </div>
    );
  }

  if (game.mode === "data") {
    const isAnimal = game.question.toLowerCase().includes("animal");
    const rows = isAnimal
      ? [
          ["Cat", 5, "bg-berry"],
          ["Dog", 3, "bg-skyplay"],
          ["Cow", 2, "bg-mango"],
        ]
      : [
          ["Mango", 5, "bg-mango"],
          ["Banana", 3, "bg-meadow"],
          ["Guava", 1, "bg-berry"],
        ];
    return (
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <p className="mb-3 text-center text-sm font-black uppercase text-slate-500">Class survey</p>
        <div className="grid gap-3">
          {rows.map(([label, count, color]) => (
            <div key={label} className="grid grid-cols-[80px_1fr_32px] items-center gap-2">
              <span className="font-black text-ink">{label}</span>
              <div className="h-8 rounded-full bg-slate-100 p-1">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${Number(count) * 18}%` }} />
              </div>
              <span className="font-black text-slate-600">{count}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

function SubtractionCard({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-lg bg-white p-4 text-center shadow-sm">
      <p className="text-sm font-black uppercase text-slate-500">{label}</p>
      <div className={`mx-auto mt-3 grid h-20 w-20 place-items-center rounded-full ${tone} text-3xl font-black text-white`}>
        {value}
      </div>
    </div>
  );
}

function IconCards({ cards }: { cards: Array<{ label: string; icon: typeof MonitorSmartphone; color: string }> }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {cards.map(({ label, icon: Icon, color }, index) => (
        <motion.div
          key={label}
          className="grid aspect-square place-items-center rounded-lg bg-white p-3 text-center shadow-sm"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.15 }}
        >
          <Icon className={`h-12 w-12 ${color}`} />
          <p className="mt-2 text-sm font-black text-ink">{label}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ShapeCard({ label, icon: Icon, color }: { label: string; icon: typeof Circle; color: string }) {
  return (
    <div className="rounded-lg bg-white p-3 shadow-sm">
      <p className="mb-2 text-sm font-black text-slate-500">{label}</p>
      <Icon className={`mx-auto h-14 w-14 ${color}`} />
    </div>
  );
}

function NumberLineCard({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-lg bg-white p-3 shadow-sm">
      <p className="text-sm font-black uppercase text-slate-500">{label}</p>
      <div className={`mx-auto mt-2 grid h-20 w-20 place-items-center rounded-full ${tone} text-3xl font-black text-white`}>
        {value}
      </div>
    </div>
  );
}

function MeasureCard({ label, color, width }: { label: string; color: string; width: string }) {
  return (
    <div className="rounded-lg bg-white p-4 text-center shadow-sm">
      <p className="text-sm font-black text-slate-500">Picture {label}</p>
      <div className="mt-6 h-8 rounded-full bg-slate-100 p-1">
        <div className={`h-full rounded-full ${color} ${width}`} />
      </div>
    </div>
  );
}

function WeightCard({ label, size }: { label: string; size: string }) {
  return (
    <div className="rounded-lg bg-white p-4 text-center shadow-sm">
      <p className="text-sm font-black text-slate-500">Basket {label}</p>
      <div className="mt-4 grid h-28 place-items-center">
        <div className={`${size} rounded-b-3xl rounded-t-lg bg-clay shadow-soft`} />
      </div>
    </div>
  );
}

function LiquidCard({ label, fill }: { label: string; fill: string }) {
  return (
    <div className="rounded-lg bg-white p-4 text-center shadow-sm">
      <p className="text-sm font-black text-slate-500">Glass {label}</p>
      <div className="relative mx-auto mt-4 h-32 w-20 overflow-hidden rounded-b-3xl rounded-t-lg border-4 border-sky-200 bg-white">
        <div className={`absolute bottom-0 left-0 right-0 rounded-t-lg bg-skyplay ${fill}`} />
      </div>
    </div>
  );
}
