import { useRef } from 'react';
import { GALLERY_IMAGES } from '../data/content';
import useInView from '../hooks/useInView';

const delays = ['delay-100','delay-200','delay-300','delay-100','delay-200','delay-300','delay-100','delay-200','delay-300'];

export default function StyleGallerySection() {
  const ref = useRef(null);
  const isVisible = useInView(ref);

  return (
    <section ref={ref} className="py-20 px-4 md:px-8 bg-white" id="gallery">
      <div className={isVisible ? 'animate-fade-up' : 'opacity-0'}>
        <p className="text-center font-body text-xs uppercase tracking-widest text-blue-600 mb-2">
          ✦ Style Inspiration
        </p>
        <h2 className="font-heading text-3xl md:text-5xl text-center mb-10 text-gray-900">
          Style Gallery
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {GALLERY_IMAGES.slice(0, 9).map((item, i) => (
          <div
            key={item.id}
            className={`overflow-hidden img-shine group aspect-square ${isVisible ? `animate-fade-up ${delays[i]}` : 'opacity-0'}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
