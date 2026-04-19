import { Link } from 'react-router-dom';
import { useWishlistContext } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import styles from './Wishlist.module.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlistContext();
  const { addToCart, isInCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>
          <span>🤍</span>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love by clicking the heart icon.</p>
          <Link to="/products" className={styles.shopBtn}>Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Wishlist ({wishlistItems.length})</h1>
          <button className={styles.clearBtn} onClick={clearWishlist}>Clear All</button>
        </div>

        <div className={styles.grid}>
          {wishlistItems.map((product) => (
            <div key={product.id} className={styles.card}>
              <Link to={`/products/${product.id}`}>
                <div className={styles.imageWrapper}>
                  <img src={product.image} alt={product.title} className={styles.image} />
                </div>
              </Link>

              <div className={styles.body}>
                <span className={styles.category}>{product.category}</span>
                <Link to={`/products/${product.id}`} className={styles.titleLink}>
                  <p className={styles.cardTitle}>{product.title}</p>
                </Link>
                <p className={styles.price}>{formatPrice(product.price)}</p>

                <div className={styles.actions}>
                  <button
                    className={styles.addBtn}
                    onClick={() => addToCart(product)}
                    disabled={isInCart(product.id)}
                  >
                    {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
