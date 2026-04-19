import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { getProductById } from '../services/api';  // ← from services/
import { useCart } from '../context/CartContext';
import { useWishlistContext } from '../context/WishlistContext';
import { formatPrice } from '../utils/helpers';
import styles from './ProductDetails.module.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart, isInCart, updateQuantity, getItemQuantity } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlistContext();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.skeleton} />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <p className={styles.error}>⚠️ {error || 'Product not found.'}</p>
          <Link to="/products" className={styles.backLink}>← Back to Products</Link>
        </div>
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);
  const wishlisted = isInWishlist(product.id);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/products" className={styles.back}>← Back to Products</Link>

        <div className={styles.card}>
          <div className={styles.imageSection}>
            <img src={product.image} alt={product.title} className={styles.image} />
          </div>

          <div className={styles.info}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.ratingRow}>
              <span className={styles.stars}>
                {'★'.repeat(Math.round(product.rating?.rate ?? 0))}
                {'☆'.repeat(5 - Math.round(product.rating?.rate ?? 0))}
              </span>
              <span className={styles.ratingText}>
                {product.rating?.rate} / 5 &nbsp;({product.rating?.count} reviews)
              </span>
            </div>

            <p className={styles.price}>{formatPrice(product.price)}</p>
            <p className={styles.description}>{product.description}</p>

            <div className={styles.actions}>
              {inCart ? (
                <div className={styles.qtyRow}>
                  <button
                    onClick={() => updateQuantity(product.id, qty - 1)}
                    className={styles.qtyBtn}
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className={styles.qty}>{qty}</span>
                  <button
                    onClick={() => updateQuantity(product.id, qty + 1)}
                    className={styles.qtyBtn}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  className={styles.addBtn}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              )}

              <button
                className={styles.wishBtn}
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
              >
                {wishlisted ? <FaHeart /> : <FiHeart />}
                {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            {inCart && (
              <Link to="/cart" className={styles.viewCart}>View Cart →</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
