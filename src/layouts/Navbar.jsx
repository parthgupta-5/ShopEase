import { Link, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlistContext } from '../context/WishlistContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlistContext();

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        {/* Brand */}
        <Link to="/" className={styles.brand}>
          ShopZone
        </Link>

        {/* Nav links */}
        <ul className={styles.links}>
          <li>
            <NavLink to="/" end className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/wishlist" className={({ isActive }) =>
              `${styles.link} ${styles.iconLink} ${isActive ? styles.active : ''}`}>
              <FiHeart />
              {wishlistItems.length > 0 && (
                <span className={styles.badge}>{wishlistItems.length}</span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) =>
              `${styles.link} ${styles.iconLink} ${isActive ? styles.active : ''}`}>
              <FiShoppingCart />
              {totalItems > 0 && (
                <span className={styles.badge}>{totalItems}</span>
              )}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
