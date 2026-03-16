import { useRef } from 'react';
import { PRODUCTS } from '../data/content';
import useInView from '../hooks/useInView';
import ProductCard from './ProductCard';

export default function LatestCollectionSection() {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef);

  return (
    <section id="latest-collection" ref={sectionRef} className="py-20 bg-gray-50">
      <div className={isVisible ? 'animate-fade-up' : 'opacity-0'}>
        <p className="text-center font-body text-xs uppercase tracking-widest text-blue-600 mb-2">
          ✦ New Arrivals
        </p>
        <h2 className="font-heading text-3xl md:text-5xl text-center mb-10 text-gray-900">
          Latest Collection
        </h2>
      </div>

      <div className={`flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory scrollbar-hide px-4 md:px-8 ${isVisible ? 'animate-fade-up delay-200' : 'opacity-0'}`}>
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            image={product.image}
            title={product.title}
          />
        ))}
      </div>
    </section>
  );
}
