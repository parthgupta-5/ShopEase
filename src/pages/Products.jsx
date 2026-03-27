import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import useProducts from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import styles from './Products.module.css';

const Products = () => {
  // Single source of truth: all data flows from useProducts
  const {
    filteredProducts,   // derived: filtered + sorted — passes straight to ProductGrid
    categories,
    loading,
    error,
    search,
    setSearch,          // SearchBar updates this
    category,
    setCategory,        // category tabs update this
    sort,
    setSort,            // Filters updates this
    priceRange,
    setPriceRange,      // Filters updates this
  } = useProducts();

  // Support ?category= from URL (e.g. Home page category links)
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>All Products</h1>
          <span className={styles.count}>{filteredProducts.length} results</span>
        </div>

        {/* Category Tabs — call setCategory directly */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${category === '' ? styles.activeTab : ''}`}
            onClick={() => setCategory('')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.tab} ${category === cat ? styles.activeTab : ''}`}
              onClick={() => setCategory(cat === category ? '' : cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* SearchBar and Filters update state in useProducts — no logic in components */}
        <div className={styles.toolbar}>
          <SearchBar value={search} onChange={setSearch} />
          <Filters
            sortBy={sort}
            onSortChange={setSort}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </div>

        {/* ProductGrid receives only filteredProducts — it has no filtering logic */}
        <ProductGrid products={filteredProducts} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default Products;
