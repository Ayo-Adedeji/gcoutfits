import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ id, image, title }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart({ id, image, title });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="w-56 md:w-64 flex-shrink-0 snap-start group">
      <div className="overflow-hidden img-shine rounded-sm h-72 md:h-80 relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Add to cart overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/70 backdrop-blur-sm py-3 px-4">
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-2 text-white font-body text-xs font-semibold tracking-wider uppercase"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
      <div className="mt-3 px-1 flex items-start justify-between gap-2">
        <div>
          <p className="font-body text-sm font-medium text-gray-800 tracking-wide group-hover:text-blue-700 transition-colors duration-200">
            {title}
          </p>
          <span className="inline-block mt-1 text-xs font-body text-gray-400 tracking-widest uppercase">
            GC Outfits
          </span>
        </div>
        <button
          onClick={handleAdd}
          className={`flex-shrink-0 mt-0.5 p-1.5 rounded-full border transition-all duration-200 ${
            added
              ? 'bg-blue-600 border-blue-600 text-white'
              : 'border-gray-200 text-gray-400 hover:border-blue-600 hover:text-blue-600'
          }`}
          aria-label={`Add ${title} to cart`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
