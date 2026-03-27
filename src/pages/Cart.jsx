import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { formatPrice, calculateTax } from '../utils/helpers';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, clearCart, totalItems, totalPrice } = useCart();

  const tax = calculateTax(totalPrice);
  const grandTotal = totalPrice + tax;

  if (cartItems.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Browse our products and add something you like.</p>
          <Link to="/products" className={styles.shopBtn}>Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Shopping Cart</h1>
          <span className={styles.count}>{totalItems} items</span>
        </div>

        <div className={styles.layout}>
          {/* Items List */}
          <div className={styles.items}>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
            <button className={styles.clearBtn} onClick={clearCart}>
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.row}>
              <span>Subtotal ({totalItems} items)</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className={styles.row}>
              <span>Tax (10%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className={styles.row}>
              <span>Shipping</span>
              <span className={styles.free}>Free</span>
            </div>
            <div className={`${styles.row} ${styles.total}`}>
              <span>Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
            <Link to="/checkout" className={styles.checkoutBtn}>
              Proceed to Checkout
            </Link>
            <Link to="/products" className={styles.continueLink}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
