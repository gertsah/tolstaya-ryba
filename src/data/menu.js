/* ============================================================================
   КАТАЛОГ МЕНЮ — «Толстая Рыба»
   ----------------------------------------------------------------------------
   ВНИМАНИЕ: это ЗАГЛУШКИ. Реальное меню берётся с сайта заведения
   https://tolstayryba.ru — их каталог подгружается динамически через API
   (раздел /shop/category/...). Замените массив `products` ниже на реальные
   данные из их каталога/API. Структура объекта товара зафиксирована:

     {
       id:          string  — уникальный идентификатор
       category:    string  — id категории (см. `categories`)
       name:        string  — название блюда
       description: string  — краткий состав
       weight:      string  — вес/граммовка (например, "250 г")
       price:       number  — цена в рублях
       image:       string  — URL фото блюда
     }

   Фото в /public/menu/*.jpg — это бесплатные снимки с Unsplash (для демо).
   Замените на реальные фото блюд из каталога заведения.
   НЕ хардкодьте товары внутри компонентов — только здесь.
   ========================================================================== */

// Категории в порядке вывода.
export const categories = [
  { id: "rolls", title: "Роллы", emoji: "🍣" },
  { id: "sushi", title: "Суши", emoji: "🍤" },
  { id: "sets", title: "Сеты", emoji: "🎁" },
  { id: "hot", title: "Горячее", emoji: "🔥" },
  { id: "drinks", title: "Напитки", emoji: "🥤" },
  { id: "desserts", title: "Десерты", emoji: "🍮" },
];

export const products = [
  // ---------------------------------------------------------------- Роллы
  { id: "r1", category: "rolls", name: "Филадельфия классик", description: "Лосось, сливочный сыр, огурец, рис, нори", weight: "250 г", price: 459, image: "/menu/u01.jpg" },
  { id: "r2", category: "rolls", name: "Калифорния с крабом", description: "Краб, авокадо, огурец, икра тобико", weight: "240 г", price: 419, image: "/menu/u02.jpg" },
  { id: "r3", category: "rolls", name: "Запечённый с угрём", description: "Угорь, сыр, соус унаги, кунжут", weight: "260 г", price: 489, image: "/menu/u24.jpg" },
  { id: "r4", category: "rolls", name: "Дракон", description: "Угорь, креветка, авокадо, соус спайси", weight: "270 г", price: 539, image: "/menu/u07.jpg" },
  { id: "r5", category: "rolls", name: "Спайси лосось", description: "Острый лосось, огурец, рис, нори", weight: "230 г", price: 389, image: "/menu/u08.jpg" },
  { id: "r6", category: "rolls", name: "Темпура с креветкой", description: "Креветка темпура, сыр, угорь, соус", weight: "280 г", price: 499, image: "/menu/u06.jpg" },

  // ---------------------------------------------------------------- Суши
  { id: "s1", category: "sushi", name: "Суши лосось", description: "Свежий лосось, рис, васаби", weight: "40 г", price: 119, image: "/menu/u22.jpg" },
  { id: "s2", category: "sushi", name: "Суши угорь", description: "Копчёный угорь, соус унаги, кунжут", weight: "45 г", price: 149, image: "/menu/u03.jpg" },
  { id: "s3", category: "sushi", name: "Суши креветка", description: "Тигровая креветка, рис, нори", weight: "40 г", price: 129, image: "/menu/u25.jpg" },
  { id: "s4", category: "sushi", name: "Суши тунец", description: "Тунец, рис, васаби", weight: "40 г", price: 139, image: "/menu/u05.jpg" },
  { id: "s5", category: "sushi", name: "Гункан с икрой", description: "Икра тобико, рис, нори", weight: "35 г", price: 159, image: "/menu/u04.jpg" },

  // ---------------------------------------------------------------- Сеты
  { id: "set1", category: "sets", name: "Сет «Толстый»", description: "32 шт: Филадельфия, Калифорния, Дракон, Спайси", weight: "1100 г", price: 1690, image: "/menu/u05.jpg" },
  { id: "set2", category: "sets", name: "Сет «Капитан»", description: "24 шт: запечённые роллы ассорти", weight: "880 г", price: 1390, image: "/menu/u04.jpg" },
  { id: "set3", category: "sets", name: "Сет «Лёгкий бриз»", description: "16 шт: классические роллы для двоих", weight: "640 г", price: 990, image: "/menu/u06.jpg" },
  { id: "set4", category: "sets", name: "Сет «Большая компания»", description: "48 шт: микс роллов, суши и гунканов", weight: "1600 г", price: 2390, image: "/menu/u01.jpg" },

  // ---------------------------------------------------------------- Горячее
  { id: "h1", category: "hot", name: "Том ям с морепродуктами", description: "Креветки, кальмар, грибы, кокос, чили", weight: "350 мл", price: 549, image: "/menu/u13.jpg" },
  { id: "h2", category: "hot", name: "Удон с курицей", description: "Пшеничная лапша, курица, овощи, терияки", weight: "320 г", price: 399, image: "/menu/u11.jpg" },
  { id: "h3", category: "hot", name: "Рис с морепродуктами", description: "Жареный рис, креветки, кальмар, яйцо", weight: "300 г", price: 379, image: "/menu/u20.jpg" },
  { id: "h4", category: "hot", name: "Гёдза с креветкой", description: "Японские пельмени на пару, 6 шт", weight: "180 г", price: 329, image: "/menu/x08.jpg" },

  // ---------------------------------------------------------------- Напитки
  { id: "d1", category: "drinks", name: "Лимонад «Цитрус»", description: "Домашний, апельсин-лайм-мята", weight: "400 мл", price: 199, image: "/menu/x12.jpg" },
  { id: "d2", category: "drinks", name: "Зелёный чай сенча", description: "Классический японский чай, чайник", weight: "500 мл", price: 249, image: "/menu/x04.jpg" },
  { id: "d3", category: "drinks", name: "Кола", description: "Охлаждённая, стекло", weight: "330 мл", price: 149, image: "/menu/u14.jpg" },
  { id: "d4", category: "drinks", name: "Морс клюквенный", description: "Натуральный, без сахара", weight: "400 мл", price: 179, image: "/menu/x03.jpg" },

  // ---------------------------------------------------------------- Десерты
  { id: "ds1", category: "desserts", name: "Моти ассорти", description: "Японские рисовые пирожные, 3 шт", weight: "120 г", price: 269, image: "/menu/x06.jpg" },
  { id: "ds2", category: "desserts", name: "Чизкейк «Мацуба»", description: "Нежный сырный десерт с матча", weight: "140 г", price: 299, image: "/menu/x05.jpg" },
  { id: "ds3", category: "desserts", name: "Банан темпура", description: "Жареный банан, мёд, мороженое", weight: "160 г", price: 259, image: "/menu/x10.jpg" },
  { id: "ds4", category: "desserts", name: "Мороженое жареное", description: "В хрустящей корочке, топпинг на выбор", weight: "130 г", price: 239, image: "/menu/x07.jpg" },
];

// Нормализуем пути к фото под base-путь сборки (нужно для GitHub Pages в
// подпапке: '/menu/x.jpg' -> '/tolstaya-ryba/menu/x.jpg'). В dev base = '/'.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
products.forEach((p) => {
  if (p.image.startsWith("/")) p.image = BASE + p.image;
});

/** Утилита: товары по категории, сохраняя порядок `categories`. */
export function productsByCategory(catId) {
  return products.filter((p) => p.category === catId);
}
