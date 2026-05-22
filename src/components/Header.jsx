import { useEffect, useState } from "react";
import FishArtwork from "./FishArtwork";

const links = [
  { href: "#menu", label: "Меню" },
  { href: "#about", label: "О нас" },
  { href: "#contacts", label: "Контакты" },
];

/* ============================================================================
   Header — залипающая шапка. Прозрачная над hero, кремовая со стеклом при
   скролле. Лого-фугу + навигация + CTA «Заказать».
   ========================================================================== */
export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-graphite/10 bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Толстая Рыба — на главную">
          <span className="w-9">
            <FishArtwork className="h-full w-full" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-graphite">
            Толстая&nbsp;Рыба
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-semibold text-graphite/80 transition-colors hover:text-fugu"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-fugu transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#menu"
          className="rounded-full bg-fugu px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(234,74,31,0.3)] transition hover:bg-fugu-deep active:scale-95"
        >
          Заказать
        </a>
      </div>
    </header>
  );
}
