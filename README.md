# 🛒 ShopEase — React Ecommerce App

A fully-featured, single-page ecommerce application built with **React + Vite**. The app uses the public [FakeStore API](https://fakestoreapi.com/) as its backend and demonstrates a clean, component-driven architecture with global state management, form validation, persistent cart, and more.

---

## 🚀 Live Demo

> Run locally with `npm run dev` — see [Getting Started](#getting-started) below.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 **Home Page** | Hero section with a CTA button and quick-access category cards (Electronics, Jewelery, Men's Clothing, Women's Clothing) |
| 🛍️ **Product Listing** | Browse all products fetched from the FakeStore API with a responsive grid layout |
| 🔍 **Search** | Real-time search by product title or description, debounced (400ms) for performance |
| 🗂️ **Category Filter** | Filter products by category using a dropdown |
| 💲 **Price Range Filter** | Filter products by minimum and maximum price |
| 🔃 **Sorting** | Sort by price (low–high / high–low), name (A–Z / Z–A), or rating |
| 📄 **Product Details** | Click any product to see its full image, description, rating, category, and price |
| 🛒 **Shopping Cart** | Add/remove items, update quantities, view subtotal and per-item total |
| ❤️ **Wishlist** | Save products for later; move items from wishlist to cart |
| 💳 **Checkout** | Multi-field shipping form with live validation; shows order summary with subtotal, 10% tax, and grand total |
| 💾 **Persistent Cart** | Cart state is saved to `localStorage` so it survives page refreshes |
| 🔔 **Toast Notifications** | Non-blocking feedback toasts for cart actions and order placement |
| 🚫 **404 Page** | Custom "Page not found" fallback route |

---

## 🗂️ Project Structure

```
src/
├── App.jsx                  # Root component — router + context providers
├── main.jsx                 # React DOM entry point
├── index.css                # Global base styles
│
├── layouts/
│   ├── Navbar.jsx           # Top navigation bar with cart & wishlist badge counts
│   └── Navbar.module.css
│
├── pages/
│   ├── Home.jsx             # Landing page — hero, category cards, CTA banner
│   ├── Products.jsx         # Product listing page with filters + grid
│   ├── ProductDetails.jsx   # Single product detail view
│   ├── Cart.jsx             # Shopping cart page
│   ├── Wishlist.jsx         # Saved items page
│   ├── Checkout.jsx         # Checkout form + order summary
│   └── *.module.css         # Scoped CSS for each page
│
├── components/
│   ├── ProductCard.jsx      # Reusable card used in the product grid
│   ├── ProductGrid.jsx      # Renders a grid of ProductCard components
│   ├── CartItem.jsx         # Single cart row with quantity controls
│   ├── Filters.jsx          # Search bar + category + price + sort controls
│   ├── SearchBar.jsx        # Standalone search input component
│   └── *.module.css         # Scoped CSS for each component
│
├── context/
│   ├── CartContext.jsx      # Global cart state (useReducer + localStorage sync)
│   └── WishlistContext.jsx  # Global wishlist state (useContext)
│
├── hooks/
│   ├── useProducts.js       # Custom hook — fetches products, handles filter/sort logic
│   ├── useWishlist.js       # Custom hook — wishlist add/remove/check helpers
│   └── useDebounce.js       # Generic debounce hook used for search input
│
├── services/
│   └── api.js               # Axios instance + API call functions (getProducts, getProductById, getCategories)
│
└── utils/
    └── helpers.js           # Utility functions: formatPrice(), calculateTax()
```

---

## 🧱 Tech Stack & Libraries

| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **Vite 8** | Build tool & dev server |
| **React Router DOM v7** | Client-side routing (SPA navigation) |
| **Axios** | HTTP requests to FakeStore API |
| **React Hook Form** | Performant form state management for the Checkout page |
| **Yup** | Schema-based form validation |
| **@hookform/resolvers** | Bridges Yup schema with React Hook Form |
| **React Toastify** | Toast notification system |
| **React Icons** | Icon library |
| **CSS Modules** | Scoped, component-level styling (no global class conflicts) |
| **FakeStore API** | Free REST API providing product, category, and cart data |

---

## 🧠 Key Concepts Demonstrated

### 1. Global State with Context API + `useReducer`
`CartContext.jsx` manages the cart using a `useReducer` pattern with defined action types (`ADD_TO_CART`, `REMOVE_FROM_CART`, `UPDATE_QUANTITY`, `CLEAR_CART`). State is automatically synced to `localStorage` with a `useEffect`.

### 2. Custom Hooks for Logic Separation
- **`useProducts`** — Fetches products and categories in parallel (`Promise.all`), then derives a filtered + sorted list using `useMemo`. All filter/sort logic lives here, not in components.
- **`useDebounce`** — Delays the search query so the filter only recomputes 400ms after the user stops typing.
- **`useWishlist`** — Wraps context access and exposes helpers like `toggleWishlist` and `isWishlisted`.

### 3. Form Validation
The Checkout page uses **React Hook Form** with a **Yup** schema for validation. Fields (name, email, address, city, ZIP) show inline error messages on invalid submission without re-rendering the entire form.

### 4. Performance Optimizations
- `useMemo` to avoid recomputing the filtered product list on every render.
- Debounced search input to avoid expensive filter operations on every keystroke.

### 5. CSS Modules
Every component and page has its own `.module.css` file. Class names are locally scoped by Vite's build system, preventing style bleed between components.

---

## 📦 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd "Project 2"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**.

### Build for Production

```bash
npm run build
```

The output is placed in the `dist/` folder.

---

## 📡 API Reference

All data is fetched from the **[FakeStore API](https://fakestoreapi.com/)** — a free, public REST API.

| Endpoint | Used For |
|---|---|
| `GET /products` | Fetch all products |
| `GET /products/:id` | Fetch a single product |
| `GET /products/categories` | Fetch all category names |

The Axios client is configured in `src/services/api.js` with a base URL and a 10-second timeout.

---

## 🗺️ Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/products` | Product Listing (with filters) |
| `/products/:id` | Product Details |
| `/cart` | Shopping Cart |
| `/wishlist` | Wishlist |
| `/checkout` | Checkout Form |
| `*` | 404 Not Found |

---

## 👨‍💻 Author

**Parth Gupta**  
Web Development III — Project 2
