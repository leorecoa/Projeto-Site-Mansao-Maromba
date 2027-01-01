import React from 'react';
import { Product, Theme } from '../../types';
import { Plus } from 'lucide-react';
import { useCart } from '../../store/useCart';
import { formatCurrency } from '../../utils/format';
import Reveal from '../../components/feedback/Reveal';

interface ProductSectionProps {
  products: Product[];
  activeTheme: Theme;
}

const ProductSection: React.FC<ProductSectionProps> = ({ products }) => {
  const { addToCart } = useCart();

  return (
    <section id="products" className="bg-slate-50 px-6 py-24">
      <div className="container mx-auto">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
            Vitrine
          </span>
          <h2 className="mt-2 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            Produtos da loja
          </h2>
          <p className="mt-3 max-w-xl text-slate-600">
            Escolha, adicione ao pedido e finalize sem dificuldade.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal key={product.id} delayMs={index * 80} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="mb-6 flex h-56 items-center justify-center rounded-2xl bg-slate-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain p-4"
                    loading="lazy"
                  />
                </div>
                <div className="mt-auto">
                  <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                  <p className="mb-4 mt-1 text-xs uppercase tracking-widest text-slate-500">
                    {product.volume} · {product.type}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-900">
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      aria-label={`Adicionar ${product.name} ao pedido`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 active:scale-95"
                    >
                      <Plus size={22} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
