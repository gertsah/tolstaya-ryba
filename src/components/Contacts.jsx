import { motion } from "framer-motion";

/* ============================================================================
   КОНТАКТЫ — ЗАМЕНИТЕ НА РЕАЛЬНЫЕ ДАННЫЕ ИЗ КАРТОЧКИ 2GIS.
   Источник: https://2gis.ru/novorossiysk/firm/70000001114451064
   (адрес/телефон/часы не удалось получить автоматически — впишите вручную)
   ========================================================================== */
const CONTACTS = {
  address: "г. Новороссийск, ул. ___________, д. __", // ← из карточки 2GIS
  phoneHuman: "+7 (___) ___-__-__", // ← из карточки 2GIS
  phoneTel: "+7000000000", // ← в формате для tel: (только цифры и +)
  hours: "Ежедневно 11:00 – 23:00", // ← из карточки 2GIS
  gis: "https://2gis.ru/novorossiysk/firm/70000001114451064",
  // Координаты Новороссийска (примерно). Замените на ТОЧНЫЕ координаты заведения,
  // чтобы маркер на Яндекс.Картах встал верно. Можно также вставить ссылку
  // организации из Яндекс.Карт (параметр ?oid=...) — см. yandexMap ниже.
  lat: 44.7235,
  lng: 37.7686,
};

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Row({ label, children }) {
  return (
    <div className="border-t border-graphite/10 py-5">
      <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-fugu">
        {label}
      </dt>
      <dd className="mt-1 text-lg text-graphite">{children}</dd>
    </div>
  );
}

export default function Contacts() {
  // Яндекс.Карты — официальный встраиваемый виджет (без ключа, работает в iframe).
  // ll = долгота,широта (порядок Яндекса), pt = маркер. Замените координаты в
  // CONTACTS на точные. Для карточки организации используйте ?oid=<id>.
  const yandexMap = `https://yandex.ru/map-widget/v1/?ll=${CONTACTS.lng}%2C${CONTACTS.lat}&z=16&pt=${CONTACTS.lng},${CONTACTS.lat},pm2rdm`;
  const yandexView = `https://yandex.ru/maps/?ll=${CONTACTS.lng}%2C${CONTACTS.lat}&z=16&pt=${CONTACTS.lng},${CONTACTS.lat},pm2rdm`;
  const yandexRoute = `https://yandex.ru/maps/?rtext=~${CONTACTS.lat}%2C${CONTACTS.lng}&rtt=auto`;

  return (
    <section id="contacts" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-fugu"
        >
          Контакты
        </motion.p>
        <motion.h2
          variants={fade}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-3 font-display text-4xl font-extrabold text-graphite sm:text-5xl"
        >
          Как нас найти
        </motion.h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Инфо */}
          <motion.div
            variants={fade}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <dl>
              <Row label="Адрес">{CONTACTS.address}</Row>
              <Row label="Телефон">
                <a className="hover:text-fugu" href={`tel:${CONTACTS.phoneTel}`}>
                  {CONTACTS.phoneHuman}
                </a>
              </Row>
              <Row label="Часы работы">{CONTACTS.hours}</Row>
            </dl>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`tel:${CONTACTS.phoneTel}`}
                className="rounded-full bg-fugu px-6 py-3 font-semibold text-white shadow-md transition hover:bg-fugu-deep active:scale-95"
              >
                Позвонить
              </a>
              <a
                href={yandexRoute}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-fugu px-6 py-3 font-semibold text-fugu transition hover:bg-fugu hover:text-white active:scale-95"
              >
                Построить маршрут
              </a>
            </div>
          </motion.div>

          {/* Карта */}
          <motion.div
            variants={fade}
            custom={3}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl shadow-[0_12px_40px_rgba(33,26,22,0.1)] ring-1 ring-graphite/5"
          >
            <iframe
              title="Яндекс.Карта — Толстая Рыба, Новороссийск"
              src={yandexMap}
              className="h-[340px] w-full sm:h-[420px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={yandexView}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white px-5 py-3 text-center text-sm font-semibold text-fugu hover:underline"
            >
              Открыть в Яндекс.Картах →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
