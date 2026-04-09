import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const categories = [
  { name: 'Living Room', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=600&fit=crop' },
  { name: 'Bedroom', image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500&h=600&fit=crop' },
  { name: 'Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=600&fit=crop' },
  { name: 'Office', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&h=600&fit=crop' },
];

export default function Home() {
  const trending = products.filter(p => p.rating >= 4.7).slice(0, 8);

  return (
    <>
      <HeroBanner />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Browse by</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-charcoal">Categories</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative overflow-hidden rounded-lg aspect-[4/5] no-underline"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-xl lg:text-2xl text-white font-light">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Top picks</p>
              <h2 className="font-display text-4xl lg:text-5xl font-light text-charcoal">Trending Now</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-block text-sm uppercase tracking-wider text-taupe hover:text-taupe-dark transition-colors no-underline border-b border-taupe pb-0.5">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&h=600&fit=crop)' }}
        >
          <div className="absolute inset-0 bg-charcoal/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-light text-white mb-4 italic">Crafted for comfort</h2>
          <p className="text-white/80 max-w-lg mx-auto mb-8">Every piece in our collection is designed with intention — to bring beauty, function, and lasting quality into your home.</p>
          <Link
            to="/shop"
            className="inline-block border border-white text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300 no-underline"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
}
