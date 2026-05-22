import { motion } from "framer-motion";
import { categories, productsByCategory } from "../data/menu";
import CategoryCarousel from "./CategoryCarousel";

/* ============================================================================
   MenuSection — каталог по категориям. Каждая категория = горизонтальная
   карусель карточек. Данные берутся из data/menu.js (заглушки -> реальный API).
   ========================================================================== */
export default function MenuSection({ onAdd }) {
  return (
    <section id="menu" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto mb-12 max-w-7xl px-6 sm:mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-fugu"
        >
          Каталог
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-3 font-display text-4xl font-extrabold text-graphite sm:text-6xl"
        >
          Что заказать
        </motion.h2>
      </div>

      <div className="flex flex-col gap-16 sm:gap-24">
        {categories.map((cat) => {
          const items = productsByCategory(cat.id);
          if (!items.length) return null;
          return (
            <div key={cat.id}>
              <div className="mx-auto mb-6 flex max-w-7xl items-end justify-between px-6">
                <h3 className="font-display text-2xl font-bold text-graphite sm:text-3xl">
                  <span className="mr-2" aria-hidden="true">
                    {cat.emoji}
                  </span>
                  {cat.title}
                </h3>
                <span className="text-sm text-graphite-soft">{items.length} позиций</span>
              </div>
              <CategoryCarousel items={items} onAdd={onAdd} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
