import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const CATEGORIES = [
  { name: 'electronics', emoji: '📱' },
  { name: 'jewelery', emoji: '💎' },
  { name: "men's clothing", emoji: '👔' },
  { name: "women's clothing", emoji: '👗' },
];

const Home = () => {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Find What You Love</h1>
        <p className={styles.heroSub}>
          Browse thousands of products across electronics, fashion, and more.
        </p>
        <Link to="/products" className={styles.cta}>
          Shop Now →
        </Link>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Browse by Category</h2>
        <div className={styles.grid}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className={styles.catCard}
            >
              <span className={styles.emoji}>{cat.emoji}</span>
              <span className={styles.catName}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.banner}>
        <h2>Ready to explore?</h2>
        <Link to="/products" className={styles.bannerBtn}>
          View All Products
        </Link>
      </section>
    </div>
  );
};

export default Home;
