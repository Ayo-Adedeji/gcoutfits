import { useRef } from 'react';
import { BRAND } from '../data/content';
import useInView from '../hooks/useInView';
import gcPic from '../assets/gcpic.jpeg';

export default function AboutSection() {
  const ref = useRef(null);
  const isVisible = useInView(ref);

  return (
    <section ref={ref} className="grid grid-cols-1 md:grid-cols-2" id="about">
      {/* Left: image — capped at 60vh on mobile, fixed height on desktop */}
      <div className={`overflow-hidden img-shine h-[60vh] md:h-[500px] rounded-2xl md:rounded-3xl m-4 md:m-8 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
        <img
          src={gcPic}
          alt="About GC Outfits fashion"
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Right: text */}
      <div className={`p-8 md:p-16 flex flex-col justify-center bg-white ${isVisible ? 'animate-fade-up delay-200' : 'opacity-0'}`}>
        <span className="uppercase tracking-widest text-blue-600 text-xs font-body mb-3 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
          </svg>
          About Us
        </span>
        <h2 className="font-heading text-3xl md:text-4xl mb-5 text-gray-900 leading-snug">
          Our Story
        </h2>
        <div className="w-12 h-0.5 bg-blue-600 mb-6" />
        <p className="font-body text-gray-500 leading-relaxed mb-8 text-sm md:text-base">
          {BRAND.about}
        </p>
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start bg-green-500 hover:bg-green-600 text-white font-body font-medium px-6 py-3 rounded-full shadow-md hover:shadow-green-400/30 hover:scale-105 transition-all duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Order on WhatsApp
        </a>
      </div>
    </section>
  );
}
