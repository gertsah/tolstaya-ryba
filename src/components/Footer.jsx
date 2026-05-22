export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-graphite py-12 text-cream">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl font-extrabold">Толстая Рыба</p>
          <p className="mt-1 text-sm text-cream/60">суши-бар • Новороссийск</p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a href="#menu" className="text-cream/80 transition hover:text-fugu-soft">
            Меню
          </a>
          <a href="#about" className="text-cream/80 transition hover:text-fugu-soft">
            О заведении
          </a>
          <a href="#contacts" className="text-cream/80 transition hover:text-fugu-soft">
            Контакты
          </a>
          <a
            href="https://2gis.ru/novorossiysk/firm/70000001114451064"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/80 transition hover:text-fugu-soft"
          >
            2ГИС
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-cream/10 px-6 pt-6 text-xs text-cream/50">
        © {year} Толстая Рыба. Все права защищены.
      </div>
    </footer>
  );
}
