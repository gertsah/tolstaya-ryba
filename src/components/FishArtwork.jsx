import { forwardRef } from "react";

/* ============================================================================
   FishArtwork — ПЛЕЙСХОЛДЕР ДЛЯ ВАШЕГО АССЕТА.
   ----------------------------------------------------------------------------
   Сейчас сюда инлайнится сгенерированный векторный логотип фугу-джентльмена
   из  src/assets/fugu-logo.svg  (импорт ?raw, чтобы SVG попал в DOM и GSAP мог
   адресовать его группы #fugu и #spikes для анимации «надувания»).

   ➜ ЧТОБЫ ВСТАВИТЬ СВОЙ АССЕТ:
     • SVG  — замените файл src/assets/fugu-logo.svg (сохраните id="fugu" и
              id="spikes" на группах, если хотите анимацию шипов отдельно), либо
     • PNG/Lottie — замените содержимое этого компонента на <img>/<Lottie/>.
       Внешний контейнер с ref ДОЛЖЕН остаться — за него «дышит» и «надувается»
       рыба (Framer Motion + GSAP в Hero).
   ========================================================================== */
import fuguRaw from "../assets/fugu-logo.svg?raw";

const FishArtwork = forwardRef(function FishArtwork({ className = "" }, ref) {
  return (
    <div
      ref={ref}
      // text-fugu задаёт currentColor по умолчанию (оранжевый). В Hero цвет SVG
      // переопределяется через GSAP (фугу становится кремовой на оранжевом фоне).
      className={`gpu select-none text-fugu ${className}`}
      // SVG инлайнится в DOM — GSAP сможет адресовать #fugu / #spikes
      dangerouslySetInnerHTML={{ __html: fuguRaw }}
      aria-hidden="false"
    />
  );
});

export default FishArtwork;
