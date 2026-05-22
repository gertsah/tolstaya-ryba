import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FishArtwork from "./FishArtwork";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   Hero — единый pinned-сценарий первого экрана:
     1) фугу «дышит» (Framer Motion);
     2) при скролле НАДУВАЕТСЯ — тело растёт, шипы вытягиваются, кремовый фон
        перетекает в оранжевый, а сама рыба перекрашивается в кремовый и
        остаётся ЯРКИМ силуэтом на оранжевом (никакого «мёртвого» одноцвета);
     3) снизу наезжает кремовая панель меню — плавный переход к каталогу.
   ========================================================================== */
export default function Hero() {
  const stageRef = useRef(null);
  const bgRef = useRef(null);
  const artRef = useRef(null);
  const titleRef = useRef(null);
  const hintRef = useRef(null);
  const panelRef = useRef(null);
  const panelInnerRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const stage = stageRef.current;
    const art = artRef.current;
    if (!stage || !art) return;

    const spikes = art.querySelector("#spikes");
    const fishSvg = art.querySelector("svg");

    const ctx = gsap.context(() => {
      gsap.set(spikes, { transformOrigin: "50% 56%" });
      gsap.set(panelRef.current, { yPercent: 100 });
      gsap.set(panelInnerRef.current, { autoAlpha: 0, y: 48 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // 1) надувание
      tl.to(art, { scale: 2.9, ease: "none", duration: 0.55 }, 0);
      tl.to(spikes, { scale: 1.45, ease: "none", duration: 0.55 }, 0);
      tl.to(bgRef.current, { backgroundColor: "#ea4a1f", ease: "none", duration: 0.5 }, 0);
      tl.to([titleRef.current, hintRef.current], { autoAlpha: 0, y: -30, ease: "none", duration: 0.28 }, 0);
      // 2) рыба становится кремовой на оранжевом
      tl.to(fishSvg, { color: "#fdf7f0", ease: "none", duration: 0.22 }, 0.34);
      // 3) панель меню наезжает снизу
      tl.to(panelRef.current, { yPercent: 0, ease: "none", duration: 0.4 }, 0.6);
      tl.to(panelInnerRef.current, { autoAlpha: 1, y: 0, ease: "none", duration: 0.25 }, 0.72);
    }, stage);

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(refresh);
      ctx.revert();
    };
  }, [reduced]);

  const breathing = reduced
    ? {}
    : { scale: [1, 1.035, 1], rotate: [0, 1.4, 0, -1.4, 0], y: [0, -8, 0] };

  return (
    <section
      ref={stageRef}
      aria-label="Толстая Рыба — суши-бар"
      className="relative"
      style={{ height: reduced ? "100vh" : "240vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Фон */}
        <div ref={bgRef} className="absolute inset-0 -z-10" style={{ backgroundColor: "#fdf7f0" }} />
        {/* Мягкое свечение для глубины */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background:radial-gradient(60%_50%_at_50%_42%,rgba(255,122,77,0.18),transparent_70%)]" />

        {/* Контент hero */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
          <div ref={titleRef} className="absolute top-[8vh] text-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-graphite sm:text-4xl">
              Толстая&nbsp;Рыба
            </h1>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.35em] text-fugu sm:text-sm">
              суши-бар • Новороссийск
            </p>
          </div>

          <div ref={artRef} className="gpu aspect-square w-[min(80vw,560px)]" style={{ transformOrigin: "50% 50%" }}>
            <motion.div className="h-full w-full" animate={breathing} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              <FishArtwork className="h-full w-full" />
            </motion.div>
          </div>

          <div ref={hintRef} className="absolute bottom-[6vh] flex flex-col items-center gap-2 text-graphite-soft">
            <span className="text-[0.7rem] uppercase tracking-[0.3em]">листайте — рыба надувается</span>
            <span className="block h-9 w-[2px] animate-pulse bg-fugu" />
          </div>
        </div>

        {/* Кремовая панель меню, наезжающая снизу (часть единого перехода) */}
        {!reduced && (
          <div ref={panelRef} className="gpu absolute inset-0 z-20 flex items-center justify-center rounded-t-[3rem] bg-cream">
            <div ref={panelInnerRef} className="flex flex-col items-center px-6 text-center">
              <div className="w-24 sm:w-28">
                <FishArtwork className="h-full w-full" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-fugu">проголодались?</p>
              <h2 className="mt-3 font-display text-5xl font-extrabold leading-[0.95] text-graphite sm:text-7xl">
                Наше меню
              </h2>
              <p className="mt-4 max-w-md text-graphite-soft">
                Свежая рыба, выверенные сеты и горячее — листайте категории вбок.
              </p>
              <svg className="mt-8 h-6 w-6 animate-bounce text-fugu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
