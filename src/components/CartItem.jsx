import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import styles from './CartItem.module.css';

// CartItem is a single row in the cart
const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className={styles.item}>
      <Link to={`/products/${item.id}`}>
        <img src={item.image} alt={item.title} className={styles.image} />
      </Link>

      <div className={styles.info}>
        <Link to={`/products/${item.id}`} className={styles.titleLink}>
          <p className={styles.title}>{item.title}</p>
        </Link>
        <span className={styles.category}>{item.category}</span>
        <span className={styles.unitPrice}>{formatPrice(item.price)} each</span>
      </div>

      <div className={styles.controls}>
        {/* Quantity controls */}
        <div className={styles.qtyRow}>
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className={styles.qtyBtn}
            aria-label="Decrease"
          >
            −
          </button>
          <span className={styles.qty}>{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className={styles.qtyBtn}
            aria-label="Increase"
          >
            +
          </button>
        </div>

        <span className={styles.total}>{formatPrice(item.price * item.quantity)}</span>

        <button
          onClick={() => removeFromCart(item.id)}
          className={styles.removeBtn}
          aria-label="Remove"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
