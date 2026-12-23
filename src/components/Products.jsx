import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';

const CARD_EFFECTS = [
  { name: 'fade', className: 'anim-fade', delay: 8000 },
  { name: 'zoom', className: 'anim-zoom', delay: 9200 },
  { name: 'slide', className: 'anim-slide', delay: 10500 },
  { name: 'flip', className: 'anim-flip', delay: 11800 },
  { name: 'parallax', className: 'anim-parallax', delay: 8800 },
  { name: 'liquid', className: 'anim-liquid', delay: 11000 }, // Marine Paint (+2000ms = 13s)
  { name: 'color', className: 'anim-color', delay: 9600 },
  { name: 'glitch', className: 'anim-glitch', delay: 12400 },
];

function ProductCard({ item, cardIndex }) {
  const [state, setState] = useState({ index: 0, cycle: 0 });
  const [isPaused, setIsPaused] = useState(false);

  const images = item.images || [];
  const effect = CARD_EFFECTS[cardIndex % CARD_EFFECTS.length];
  const delay = images.length <= 2 ? effect.delay + 2000 : effect.delay;

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setState((prev) => ({
        index: (prev.index + 1) % images.length,
        cycle: prev.cycle + 1,
      }));
    }, delay);

    return () => clearInterval(timer);
  }, [images.length, isPaused, delay]);

  const goTo = (nextIndex) => {
    setState((prev) => ({
      index: (nextIndex + images.length) % images.length,
      cycle: prev.cycle + 1,
    }));
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl"
    >
      {images.length > 0 && (
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <img
            key={`${item.name}-${state.index}-${state.cycle}`}
            src={images[state.index]}
            alt={`${item.name} view ${state.index + 1}`}
            className={`h-full w-full object-cover ${effect.className}`}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(state.index - 1)}
                aria-label={`Previous ${item.name} image`}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/65 p-1.5 text-white opacity-0 transition hover:bg-slate-900 group-hover:opacity-100"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => goTo(state.index + 1)}
                aria-label={`Next ${item.name} image`}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/65 p-1.5 text-white opacity-0 transition hover:bg-slate-900 group-hover:opacity-100"
              >
                <ChevronRight size={16} />
              </button>

              <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
                {images.map((_, dotIndex) => (
                  <button
                    key={dotIndex}
                    type="button"
                    onClick={() => goTo(dotIndex)}
                    aria-label={`Show ${item.name} image ${dotIndex + 1}`}
                    className={`h-2 w-2 rounded-full transition ${
                      dotIndex === state.index
                        ? 'scale-110 bg-orange-500'
                        : 'bg-white/70 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
        <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
      </div>
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Our Product Range
          </span>
          <h2 className="mt-1.5 text-3xl font-bold text-slate-900">
            Premium Quality Coatings
          </h2>
          <p className="mt-2 text-slate-600">
            Whether you are painting a home, commercial building, or industrial facility,
            we have the right finish for every surface.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item, cardIndex) => (
            <ProductCard key={item.name} item={item} cardIndex={cardIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
