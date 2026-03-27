import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import Navbar from './layouts/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import './index.css';

const App = () => {
  return (
    // CartProvider and WishlistProvider make cart/wishlist available everywhere
    <CartProvider>
      <WishlistProvider>
        <Router>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              {/* 404 */}
              <Route
                path="*"
                element={
                  <div style={{ textAlign: 'center', padding: '80px 24px', color: '#555' }}>
                    <h1 style={{ fontSize: '3rem', color: '#111' }}>404</h1>
                    <p>Page not found.</p>
                    <a href="/" style={{ color: '#111', fontWeight: 700 }}>Go Home</a>
                  </div>
                }
              />
            </Routes>
          </main>
          {/* Toast notifications — bottom-right, dark theme */}
          <ToastContainer theme="dark" />
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
};

export default App;
