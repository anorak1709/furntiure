import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-semibold text-white tracking-wider mb-3">MAISON</h3>
            <p className="text-sm leading-relaxed">Curated furniture & home decor for the modern home. Timeless design, exceptional craft.</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">Shop</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/shop?category=Living+Room" className="hover:text-white transition-colors no-underline text-white/70">Living Room</Link>
              <Link to="/shop?category=Bedroom" className="hover:text-white transition-colors no-underline text-white/70">Bedroom</Link>
              <Link to="/shop?category=Kitchen" className="hover:text-white transition-colors no-underline text-white/70">Kitchen</Link>
              <Link to="/shop?category=Office" className="hover:text-white transition-colors no-underline text-white/70">Office</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">Company</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/about" className="hover:text-white transition-colors no-underline text-white/70">About Us</Link>
              <Link to="/contact" className="hover:text-white transition-colors no-underline text-white/70">Contact</Link>
            </div>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-white/50 mb-4">Account</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/login" className="hover:text-white transition-colors no-underline text-white/70">Login</Link>
              <Link to="/cart" className="hover:text-white transition-colors no-underline text-white/70">Cart</Link>
              <Link to="/wishlist" className="hover:text-white transition-colors no-underline text-white/70">Wishlist</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} MAISON. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
