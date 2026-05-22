import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Arrow({ dir, onClick, disabled }) {
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Назад" : "Вперёд"}
      onClick={onClick}
      disabled={disabled}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-fugu shadow-md ring-1 ring-graphite/5 transition disabled:cursor-not-allowed disabled:opacity-30 hover:bg-fugu hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </button>
  );
}

/* ============================================================================
   CategoryCarousel — горизонтальная карусель карточек одной категории.
   Свайп на мобиле, драг + стрелки на десктопе (Embla). Карточки появляются
   со stagger-анимацией при попадании в вьюпорт (Framer Motion whileInView).
   ========================================================================== */
export default function CategoryCarousel({ items, onAdd }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback((api) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <motion.div
          className="flex gap-5 px-4 sm:px-8"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {items.map((p) => (
            <div
              key={p.id}
              className="min-w-0 shrink-0 grow-0 basis-[78%] sm:basis-[46%] md:basis-[31%] lg:basis-[23%]"
            >
              <ProductCard product={p} onAdd={onAdd} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Стрелки — на десктопе */}
      <div className="mt-5 hidden items-center justify-end gap-3 px-8 md:flex">
        <Arrow dir="prev" onClick={() => emblaApi?.scrollPrev()} disabled={!canPrev} />
        <Arrow dir="next" onClick={() => emblaApi?.scrollNext()} disabled={!canNext} />
      </div>
    </div>
  );
}
