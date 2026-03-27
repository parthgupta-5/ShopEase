import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlistContext } from '../context/WishlistContext';
import { formatPrice } from '../utils/helpers';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlistContext();

  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);
  const wishlisted = isInWishlist(product.id);

  return (
    <div className={styles.card}>
      {/* Wishlist button */}
      <button
        className={styles.wishBtn}
        onClick={() => toggleWishlist(product)}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {wishlisted ? (
          <FaHeart className={styles.heartFilled} />
        ) : (
          <FiHeart className={styles.heart} />
        )}
      </button>

      {/* Image */}
      <Link to={`/products/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </div>
      </Link>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>

        <Link to={`/products/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>

        <div className={styles.ratingRow}>
          <span className={styles.stars}>
            {'★'.repeat(Math.round(product.rating?.rate ?? 0))}
            {'☆'.repeat(5 - Math.round(product.rating?.rate ?? 0))}
          </span>
          <span className={styles.ratingCount}>({product.rating?.count})</span>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            className={`${styles.addBtn} ${inCart ? styles.inCart : ''}`}
            onClick={() => addToCart(product)}
          >
            {inCart ? `In Cart (${qty})` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
