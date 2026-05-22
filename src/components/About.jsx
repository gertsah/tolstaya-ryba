import { motion } from "framer-motion";
import FishArtwork from "./FishArtwork";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  { title: "Свежесть каждый день", text: "Рыбу принимаем и разделываем ежедневно — никакой заморозки на витрине." },
  { title: "Сеты под компанию", text: "От лёгкого ужина на двоих до большого набора на весь стол." },
  { title: "Доставка по городу", text: "Привезём горячее горячим, а роллы — идеально холодными." },
];

/* ============================================================================
   About — короткий блок о заведении.
   ========================================================================== */
export default function About() {
  return (
    <section id="about" className="bg-cream-2 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        {/* Текст */}
        <div>
          <motion.p
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-[0.3em] text-fugu"
          >
            О заведении
          </motion.p>
          <motion.h2
            variants={fade}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-3 font-display text-4xl font-extrabold leading-tight text-graphite sm:text-5xl"
          >
            Толстая Рыба — про вкус, а не про понты
          </motion.h2>
          <motion.p
            variants={fade}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-5 max-w-xl text-lg text-graphite-soft"
          >
            Суши-бар в Новороссийске, где аппетитная подача встречается с честными
            порциями. Мы любим простые вещи: свежую рыбу, правильный рис и соусы,
            которые хочется доедать ложкой. Заходите в гости или заказывайте домой.
          </motion.p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fade}
                custom={i + 3}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <h3 className="font-display text-base font-bold text-graphite">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-graphite-soft">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Маскот */}
        <motion.div
          variants={fade}
          custom={2}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto w-[min(70vw,420px)]"
        >
          <FishArtwork className="h-full w-full drop-shadow-[0_20px_40px_rgba(234,74,31,0.18)]" />
        </motion.div>
      </div>
    </section>
  );
}
