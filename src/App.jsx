import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MenuSection from "./components/MenuSection";
import About from "./components/About";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";

export default function App() {
  const reduced = useReducedMotion();
  useLenis(!reduced); // плавный скролл (Lenis) — выключен при reduced motion

  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState(null);

  const handleAdd = (product) => {
    setCart((c) => c + 1);
    setToast(product.name);
    window.clearTimeout(handleAdd._t);
    handleAdd._t = window.setTimeout(() => setToast(null), 2200);
  };

  return (
    <>
      <span id="top" />
      <Header />

      {/* Плавающий счётчик корзины */}
      <AnimatePresence>
        {cart > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed right-4 top-20 z-50 flex items-center gap-2 rounded-full bg-graphite px-4 py-2 font-semibold text-cream shadow-lg"
          >
            <span aria-hidden="true">🛒</span>
            <span>{cart}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Тост «добавлено» */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-graphite px-5 py-3 text-sm font-medium text-cream shadow-xl"
            role="status"
          >
            «{toast}» — в корзине
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero />
        <MenuSection onAdd={handleAdd} />
        <Marquee />
        <About />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
