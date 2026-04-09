import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import products from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { items: wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-3xl text-charcoal mb-4">Product not found</h1>
        <Link to="/shop" className="text-taupe hover:text-taupe-dark underline">Back to Shop</Link>
      </div>
    );
  }

  const isWishlisted = wishlistItems.some(i => i.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setQuantity(1);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.rating));

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted mb-8">
        <Link to="/" className="hover:text-charcoal no-underline text-muted">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-charcoal no-underline text-muted">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image */}
        <div className="bg-cream rounded-lg overflow-hidden aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">{product.category}</p>
          <h1 className="font-display text-3xl lg:text-4xl font-light text-charcoal mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {stars.map((filled, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill={filled ? '#8B7355' : 'none'} viewBox="0 0 24 24" stroke="#8B7355" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-muted">{product.rating}</span>
          </div>

          <p className="text-2xl font-light text-charcoal mb-6">${product.price.toLocaleString()}</p>
          <p className="text-muted leading-relaxed mb-8">{product.description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs uppercase tracking-wider text-muted">Qty</span>
            <div className="flex items-center border border-border">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-cream transition-colors cursor-pointer bg-transparent border-none"
              >
                −
              </button>
              <span className="w-10 h-10 flex items-center justify-center text-sm border-x border-border">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-cream transition-colors cursor-pointer bg-transparent border-none"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-charcoal text-white py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-taupe transition-colors cursor-pointer border-none"
            >
              Add to Cart
            </button>
            <button
              onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
              className={`w-14 border flex items-center justify-center transition-colors cursor-pointer ${
                isWishlisted ? 'bg-taupe border-taupe text-white' : 'bg-transparent border-border text-muted hover:border-taupe hover:text-taupe'
              }`}
              title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
