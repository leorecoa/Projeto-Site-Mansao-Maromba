import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../store/useCart';
import { formatCurrency } from '../../utils/format';

interface HeroProps {
  products: Product[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

const Hero: React.FC<HeroProps> = ({ products, activeIndex, setActiveIndex }) => {
  const { addToCart } = useCart();
  const activeProduct = products[activeIndex];
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  if (!activeProduct) return null;

  const handleNext = () => setActiveIndex((activeIndex + 1) % products.length);
  const handlePrev = () =>
    setActiveIndex((activeIndex - 1 + products.length) % products.length);
  const parallax = reducedMotion ? 0 : Math.min(scrollY * 0.08, 64);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-28 sm:pt-36 pb-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-blue-50"
        style={{ transform: `translateY(${parallax}px)` }}
      />
      <div className="container relative mx-auto grid grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-blue-700">
            Vitrine da loja
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.02] tracking-tight text-slate-900 sm:text-6xl">
            {activeProduct.name}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            {activeProduct.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span className="text-3xl font-black text-slate-900">
              {formatCurrency(activeProduct.price)}
            </span>
            <button
              onClick={() => addToCart(activeProduct)}
              className="rounded-full bg-blue-600 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
            >
              Adicionar ao pedido
            </button>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Produto anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Próximo produto"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              <ChevronRight size={20} />
            </button>
            <span className="text-sm font-medium text-slate-500">
              {activeIndex + 1} de {products.length}
            </span>
          </div>
        </div>

        <div className="relative order-1 flex justify-center lg:order-2">
          <div
            className="relative flex h-[360px] w-full max-w-xl items-center justify-center rounded-[2rem] border border-slate-200 bg-slate-50 sm:h-[520px]"
            style={{ transform: `translateY(${-parallax * 0.5}px)` }}
          >
            <img
              key={activeProduct.id}
              src={activeProduct.image}
              alt={activeProduct.name}
              className="h-[300px] object-contain sm:h-[440px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
