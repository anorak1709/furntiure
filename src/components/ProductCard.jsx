import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { items: wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();
  const isWishlisted = wishlistItems.some(i => i.id === product.id);

  return (
    <div className="group">
      <Link to={`/product/${product.id}`} className="block no-underline">
        <div className="relative overflow-hidden bg-cream rounded-lg aspect-square mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors duration-300" />
        </div>
      </Link>

      <div className="flex items-start justify-between gap-2">
        <div>
          <Link to={`/product/${product.id}`} className="no-underline">
            <h3 className="text-sm font-medium text-charcoal group-hover:text-taupe transition-colors">{product.name}</h3>
          </Link>
          <p className="text-sm text-muted mt-0.5">${product.price.toLocaleString()}</p>
        </div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <button
            onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
            className="p-1.5 text-muted hover:text-taupe transition-colors cursor-pointer bg-transparent border-none"
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
          <button
            onClick={() => addToCart(product)}
            className="p-1.5 text-muted hover:text-taupe transition-colors cursor-pointer bg-transparent border-none"
            title="Add to cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
