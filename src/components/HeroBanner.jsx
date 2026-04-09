import { Link } from 'react-router-dom';

export default function HeroBanner() {
  return (
    <section className="relative h-[85vh] min-h-[500px] overflow-hidden bg-cream">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&h=900&fit=crop)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/30 to-transparent" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-center">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70 mb-4 animate-fade-up opacity-0 stagger-1">
            New Collection 2026
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-6 animate-fade-up opacity-0 stagger-2">
            Live with<br />
            <span className="italic font-normal">intention</span>
          </h1>
          <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-8 max-w-md animate-fade-up opacity-0 stagger-3">
            Curated furniture that transforms spaces into sanctuaries. Designed for the way you live.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-white text-charcoal px-8 py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-taupe hover:text-white transition-all duration-300 no-underline animate-fade-up opacity-0 stagger-4"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
