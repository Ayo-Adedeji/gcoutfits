import { useRef } from 'react';
import { FEATURED_STYLES } from '../data/content';
import useInView from '../hooks/useInView';

export default function FeaturedStylesSection() {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef);

  const byArea = Object.fromEntries(FEATURED_STYLES.map((i) => [i.gridArea, i]));
  const largeLeft  = byArea['large-left'];
  const topRight   = byArea['top-right'];
  const bottomRight = byArea['bottom-right'];
  const wideBottom = byArea['wide-bottom'];

  return (
    <section ref={sectionRef} className="py-20 px-4 md:px-8 bg-white" id="featured">
      {/* Heading */}
      <div className={isVisible ? 'animate-fade-up' : 'opacity-0'}>
        <p className="text-center font-body text-xs uppercase tracking-widest text-blue-600 mb-2">
          ✦ Curated For You
        </p>
        <h2 className="font-heading text-3xl md:text-5xl text-center mb-10 text-gray-900">
          Featured Styles
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {/* Large left */}
        <div className={`overflow-hidden img-shine group md:row-span-2 ${isVisible ? 'animate-fade-up delay-100' : 'opacity-0'}`}>
          <img
            src={largeLeft.image}
            alt={largeLeft.alt}
            className="w-full object-cover group-hover:scale-105 transition-transform duration-700 h-[500px] md:h-full"
          />
        </div>

        {/* Top right */}
        <div className={`overflow-hidden img-shine group ${isVisible ? 'animate-fade-up delay-200' : 'opacity-0'}`}>
          <img
            src={topRight.image}
            alt={topRight.alt}
            className="w-full h-60 md:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Bottom right */}
        <div className={`overflow-hidden img-shine group ${isVisible ? 'animate-fade-up delay-300' : 'opacity-0'}`}>
          <img
            src={bottomRight.image}
            alt={bottomRight.alt}
            className="w-full h-60 md:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Wide bottom */}
        <div className={`overflow-hidden img-shine group col-span-1 md:col-span-2 ${isVisible ? 'animate-fade-up delay-400' : 'opacity-0'}`}>
          <img
            src={wideBottom.image}
            alt={wideBottom.alt}
            className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}
