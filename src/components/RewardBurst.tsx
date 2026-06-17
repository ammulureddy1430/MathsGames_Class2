import { motion } from "framer-motion";
import { palette } from "../data/assets";

export function RewardBurst({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, index) => (
        <motion.span
          key={index}
          className="confetti-piece"
          style={{ backgroundColor: palette[index % palette.length], left: `${12 + ((index * 17) % 76)}%`, top: "42%" }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{ y: [-20, -90 - (index % 5) * 18, 220], rotate: 280, opacity: [1, 1, 0] }}
          transition={{ duration: 1.2, delay: index * 0.015, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
