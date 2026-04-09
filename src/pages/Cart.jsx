import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-4xl font-light text-charcoal mb-4">Your Cart</h1>
        <p className="text-muted mb-8">Your cart is empty.</p>
        <Link
          to="/shop"
          className="inline-block bg-charcoal text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-taupe transition-colors no-underline"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
      <h1 className="font-display text-4xl lg:text-5xl font-light text-charcoal mb-12 text-center">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-5 pb-6 border-b border-border">
              <Link to={`/product/${product.id}`} className="shrink-0">
                <img src={product.image} alt={product.name} className="w-24 h-24 lg:w-28 lg:h-28 object-cover rounded-lg bg-cream" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/product/${product.id}`} className="text-sm font-medium text-charcoal hover:text-taupe no-underline transition-colors">
                      {product.name}
                    </Link>
                    <p className="text-sm text-muted mt-0.5">{product.category}</p>
                  </div>
                  <p className="text-sm font-medium text-charcoal whitespace-nowrap">
                    ${(product.price * quantity).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-cream transition-colors cursor-pointer bg-transparent border-none text-sm"
                    >
                      −
                    </button>
                    <span className="w-8 h-8 flex items-center justify-center text-xs border-x border-border">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-cream transition-colors cursor-pointer bg-transparent border-none text-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-xs uppercase tracking-wider text-muted hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-cream rounded-lg p-8 h-fit lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-light text-charcoal mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="text-charcoal">${totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span className="text-taupe">Free</span>
            </div>
            <div className="border-t border-border pt-3 mt-3 flex justify-between font-medium">
              <span className="text-charcoal">Total</span>
              <span className="text-charcoal text-lg">${totalPrice.toLocaleString()}</span>
            </div>
          </div>
          <button
            onClick={() => alert('Thank you for your order! (This is a demo)')}
            className="w-full mt-6 bg-charcoal text-white py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-taupe transition-colors cursor-pointer border-none"
          >
            Checkout
          </button>
          <button
            onClick={clearCart}
            className="w-full mt-3 text-xs uppercase tracking-wider text-muted hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none py-2"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
