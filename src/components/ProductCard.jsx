import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const ruble = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

/* ============================================================================
   ProductCard — карточка блюда: фото, название, состав, вес, цена, «В корзину».
   ========================================================================== */
export default function ProductCard({ product, onAdd }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(33,26,22,0.06)] ring-1 ring-graphite/5 transition-shadow duration-300 hover:shadow-[0_16px_44px_rgba(234,74,31,0.16)]"
    >
      {/* Фото */}
      <div className="relative aspect-square overflow-hidden bg-cream-2">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-soft group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium text-graphite-soft backdrop-blur">
          {product.weight}
        </span>
      </div>

      {/* Контент */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-graphite">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-graphite-soft">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-display text-xl font-extrabold text-fugu">
            {ruble(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAdd?.(product)}
            className="rounded-full bg-fugu px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-fugu-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fugu active:scale-95"
          >
            В корзину
          </button>
        </div>
      </div>
    </motion.article>
  );
}
