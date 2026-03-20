# SHOPIX

> A production-grade e-commerce frontend built with React — fast, modern, and fully responsive.

---

## Overview

Shopix is a full-featured e-commerce product explorer and cart management application built entirely on the frontend using React. It simulates the core experience of a real online store — from product discovery and filtering to cart management and checkout — with a refined dark UI, smooth interactions, and infinite product loading powered by live APIs.

---

## Live Demo

> Run locally with `npm run dev` — see setup instructions below.

---

## Features

**Product Discovery**
- Infinite scroll product feed — products load continuously as you scroll, across all categories
- Real-time search with debounce optimization
- Category filtering via tabs and sidebar
- Price range filtering
- Sort by price (low to high, high to low) and top rated

**Product Detail Page**
- Full product information with image display
- Quantity selector
- Add to cart and wishlist actions
- Buy Now direct checkout
- Customer reviews section with rating breakdown
- Related products horizontal row
- Product specifications panel

**Cart**
- Add, remove, and update item quantities
- Persistent cart via localStorage
- GST (18%) calculation
- Free delivery indicator
- Promo code input field
- Real-time order summary

**Wishlist**
- Save and remove products
- Move all wishlist items to cart at once
- Persistent wishlist via localStorage

**Checkout**
- Multi-section form — personal info, delivery address, payment
- Full validation with react-hook-form and Yup schema
- Order placement loading animation
- Success confirmation screen

**UI and UX**
- Pure black background (#000000) with dark card surfaces (#181818)
- Orange accent system (#FF6B00) throughout
- Bebas Neue display font paired with Outfit body font
- Skeleton loading states for all product grids
- Advanced animated bars loader for infinite scroll
- Fully responsive — desktop, tablet (768px), and mobile (375px / 425px)
- Horizontal product scroll on mobile
- Hamburger navigation menu on mobile
- Active page highlight in navbar
- Toast notifications for all user actions
- Smooth fade-in-up animations on product cards

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |
| Form Handling | React Hook Form + Yup |
| Animations | Framer Motion |
| Icons | React Icons |
| Notifications | React Toastify |
| Image Slider | Swiper.js |
| Styling | Inline styles + Tailwind CSS utilities |
| Build Tool | Vite |

---

## APIs Used

**FakeStore API** — `https://fakestoreapi.com`

Used for product detail pages via `/products/:id`.

**DummyJSON API** — `https://dummyjson.com/products`

Used for the infinite scroll product feed across 20+ categories including smartphones, laptops, clothing, jewellery, skincare, furniture, and more. Enables truly unlimited product loading by rotating through all available categories.

---

## Project Structure

```
src/
  components/
    Navbar.jsx          — Sticky navbar with active link detection and mobile hamburger
    Layout.jsx          — App shell with footer
    ProductCard.jsx     — Individual product card with cart and wishlist actions
    ProductGrid.jsx     — Responsive product grid with skeleton loading
    CartItem.jsx        — Cart item row with quantity controls
    SearchBar.jsx       — Controlled search input with clear button
    Filters.jsx         — Sidebar filter panel (sort, category, price range)
    InfiniteLoader.jsx  — Animated bars loader for infinite scroll

  pages/
    Home.jsx            — Hero, features strip, category tabs, infinite product feed
    Products.jsx        — Full product listing with filters and infinite scroll
    ProductDetails.jsx  — Detailed product view with reviews and related products
    Cart.jsx            — Shopping cart with order summary
    Wishlist.jsx        — Saved products
    Checkout.jsx        — Multi-step checkout form

  context/
    CartContext.jsx     — Global cart and wishlist state via Context API

  hooks/
    useInfiniteProducts.js   — Infinite scroll hook using DummyJSON pagination
    useProducts.js           — FakeStore API fetch hook
    useCart.js               — Cart logic abstraction
    useWishlist.js           — Wishlist logic abstraction
    useDebounce.js           — Debounce hook for search input

  services/
    api.js              — Axios API service for FakeStore endpoints

  utils/
    helpers.js          — Price formatter (INR), tax calculator, rating utilities
```

---

## Getting Started

**Prerequisites**

- Node.js v18 or higher
- npm v9 or higher

**Installation**

```bash
# Clone the repository
git clone https://github.com/yourusername/shopix.git

# Navigate into the project
cd shopix

# Install dependencies
npm install
```

**Development Server**

```bash
npm run dev
```

The application will start at `http://localhost:2200`

**Production Build**

```bash
npm run build
```

**Preview Production Build**

```bash
npm run preview
```

---

## Dependencies

```json
"react": "^18.x",
"react-dom": "^18.x",
"react-router-dom": "^6.x",
"axios": "^1.x",
"react-hook-form": "^7.x",
"@hookform/resolvers": "^3.x",
"yup": "^1.x",
"framer-motion": "^11.x",
"react-icons": "^5.x",
"react-toastify": "^10.x",
"swiper": "^11.x",
"uuid": "^9.x"
```

---

## Currency

All prices are displayed in Indian Rupees (INR). Conversion from USD source data uses a fixed rate of 1 USD = 83 INR. GST is applied at 18% during cart and checkout calculations.

---

## Responsive Breakpoints

| Breakpoint | Layout Behavior |
|---|---|
| 425px and below | Single-column, horizontal scroll rows, hamburger nav |
| 426px to 768px | Two-column grid, stacked checkout and cart |
| 769px and above | Full desktop layout with sidebar filters |

---

## License

```
MIT License

Copyright (c) 2025 Sambhav Dwivedi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Author

**Sambhav Dwivedi**

Website — (https://sambhavdwivedi.in/)