# Home Decor & Furniture Shopping Platform — Design Spec

## Context

Build a frontend-only home decor and furniture shopping platform as a React SPA. The site serves as a modern, minimalist e-commerce experience with mock data — no backend required.

## Tech Stack

- **Vite** — dev server and build tool
- **React 18** — UI library
- **React Router v6** — client-side routing
- **Tailwind CSS** — utility-first styling
- **Google Fonts (Inter)** — typography

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero banner, featured categories, trending products, promo banner |
| `/shop` | Shop | Product grid with category filter and sort dropdown |
| `/product/:id` | Product Detail | Large image, description, price, quantity selector, add to cart/wishlist |
| `/cart` | Cart | Cart items list, quantity controls, remove, order summary with total |
| `/wishlist` | Wishlist | Wishlisted products grid, move-to-cart and remove actions |
| `/about` | About | Brand story, values, team |
| `/contact` | Contact | Contact form (name, email, message) |
| `/login` | Login | Email/password login form with toggle to register form |

## File Structure

```
src/
├── components/
│   ├── Header.jsx        # Sticky nav: logo, links, cart/wishlist/login icons
│   ├── Footer.jsx        # Site footer with links and copyright
│   ├── ProductCard.jsx   # Card used in Shop and Home grids
│   ├── HeroBanner.jsx    # Home page hero section
│   └── Layout.jsx        # Wraps Header + Outlet + Footer
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── Login.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── data/
│   └── products.js       # 12-16 mock furniture items
├── App.jsx               # Router config with Layout route
├── main.jsx              # Entry point, context providers
└── index.css             # Tailwind directives
```

## State Management

Three React Context providers, each using `useReducer`:

### AuthContext
- State: `{ user: null | { name, email } }`
- Actions: `login(email, password)`, `register(name, email, password)`, `logout()`
- Mock: any email/password combo succeeds

### CartContext
- State: `{ items: [{ product, quantity }] }`
- Actions: `addToCart(product)`, `removeFromCart(productId)`, `updateQuantity(productId, quantity)`, `clearCart()`

### WishlistContext
- State: `{ items: [product] }`
- Actions: `addToWishlist(product)`, `removeFromWishlist(productId)`

## Component Details

### Header
- Sticky top position
- Logo (text) on left
- Nav links center: Home, Shop, About, Contact
- Icon buttons right: Wishlist (heart), Cart (bag + item count badge), Login/User avatar
- Mobile: hamburger menu toggles nav links

### Home Page
- Hero banner: large background image, headline, CTA button linking to `/shop`
- Featured categories: 4-card grid (Living Room, Bedroom, Kitchen, Office) linking to `/shop?category=X`
- Trending products: grid of 4-8 ProductCards
- Promotional banner: full-width section with message

### Shop Page
- Filter bar: category buttons (All, Living Room, Bedroom, Kitchen, Office)
- Sort dropdown: Price Low-High, Price High-Low, Name A-Z
- Product grid: responsive grid of ProductCards
- Each ProductCard: image, name, price, "Add to Cart" button, wishlist heart icon

### Product Detail Page
- Large product image
- Name, price, rating, full description
- Quantity selector (+/- buttons)
- "Add to Cart" and "Add to Wishlist" buttons

### Cart Page
- List of items: image thumbnail, name, price, quantity +/- controls, remove button, line total
- Order summary sidebar: subtotal, shipping (free), total
- "Checkout" button (placeholder — shows alert)

### Wishlist Page
- Grid of wishlisted products
- Each card: image, name, price, "Move to Cart" button, "Remove" button

### Login Page
- Toggle between Login and Register forms
- Login: email, password fields + submit button
- Register: name, email, password fields + submit button
- On success: redirect to Home, update AuthContext

### About Page
- Brand story section
- Values/mission
- Static content

### Contact Page
- Form: name, email, message textarea, submit button
- On submit: show success message (no real backend)

## Design Tokens (Tailwind)

- **Background**: `#FFFFFF` (primary), `#F5F5F0` (secondary/warm off-white)
- **Text**: `#1A1A1A` (primary), `#6B7280` (secondary/muted)
- **Accent**: `#8B7355` (warm brown/taupe)
- **Accent hover**: `#6B5842`
- **Border/divider**: `#E5E5E5`
- **Font**: Inter (Google Fonts)
- **Border radius**: `rounded-lg` (8px) for cards, `rounded-md` (6px) for buttons

## Responsive Breakpoints

- Mobile-first approach
- `sm` (640px): 2-column product grids
- `md` (768px): sidebar filters, expanded nav
- `lg` (1024px): 3-column grids, full header
- `xl` (1280px): 4-column grids, max-width container

## Mock Data

12-16 products in `data/products.js` with fields:
- `id` (number)
- `name` (string)
- `price` (number)
- `category` ("Living Room" | "Bedroom" | "Kitchen" | "Office")
- `image` (placeholder URL from picsum.photos)
- `description` (string)
- `rating` (number, 1-5)

## Verification

1. `npm run dev` — app starts without errors
2. Navigate every route — all pages render correctly
3. Add products to cart from Shop and Product Detail pages
4. Update quantities and remove items in Cart
5. Add/remove wishlist items, move to cart
6. Login and register with mock credentials
7. Test mobile responsive layout (hamburger menu, stacked grids)
8. Category filtering and sorting on Shop page works
