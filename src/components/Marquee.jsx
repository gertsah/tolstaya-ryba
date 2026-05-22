import { useReducedMotion } from "../hooks/useReducedMotion";

/* ============================================================================
   Marquee — кинетическая бегущая строка. Дизайн-акцент и визуальная «связка»
   между секциями. На паузе при prefers-reduced-motion.
   ========================================================================== */
const WORDS = [
  "СВЕЖАЯ РЫБА",
  "РОЛЛЫ",
  "СЕТЫ",
  "ГОРЯЧЕЕ",
  "ДОСТАВКА ПО ГОРОДУ",
  "СУШИ",
];

export default function Marquee({ reverse = false }) {
  const reduced = useReducedMotion();
  const row = [...WORDS, ...WORDS]; // дублируем для бесшовности

  return (
    <div className="relative overflow-hidden bg-fugu py-5 text-cream select-none">
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        style={
          reduced
            ? undefined
            : {
                animation: `marquee 26s linear infinite${reverse ? " reverse" : ""}`,
              }
        }
      >
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {w}
            </span>
            <span className="text-2xl text-cream/70 sm:text-4xl" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
