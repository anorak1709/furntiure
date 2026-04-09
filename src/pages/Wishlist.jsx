import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-4xl font-light text-charcoal mb-4">Your Wishlist</h1>
        <p className="text-muted mb-8">Your wishlist is empty.</p>
        <Link
          to="/shop"
          className="inline-block bg-charcoal text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-taupe transition-colors no-underline"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Saved items</p>
        <h1 className="font-display text-4xl lg:text-5xl font-light text-charcoal">Your Wishlist</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
        {items.map((product) => (
          <div key={product.id} className="group">
            <Link to={`/product/${product.id}`} className="block no-underline">
              <div className="relative overflow-hidden bg-cream rounded-lg aspect-square mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
            <h3 className="text-sm font-medium text-charcoal">{product.name}</h3>
            <p className="text-sm text-muted mt-0.5 mb-3">${product.price.toLocaleString()}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleMoveToCart(product)}
                className="flex-1 bg-charcoal text-white py-2 text-xs uppercase tracking-wider hover:bg-taupe transition-colors cursor-pointer border-none"
              >
                Move to Cart
              </button>
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="px-3 py-2 border border-border text-muted text-xs uppercase tracking-wider hover:border-charcoal hover:text-charcoal transition-colors cursor-pointer bg-transparent"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
