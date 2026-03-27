import styles from './Filters.module.css';
import { SORT_OPTIONS } from '../hooks/useProducts';

// Price range options
const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 – $100', min: 50, max: 100 },
  { label: '$100 – $300', min: 100, max: 300 },
  { label: 'Over $300', min: 300, max: Infinity },
];

const Filters = ({ sortBy, onSortChange, priceRange, onPriceRangeChange }) => {
  // Match current priceRange to a label for the select
  const selectedLabel = PRICE_RANGES.find(
    (r) => r.min === priceRange.min && r.max === priceRange.max
  )?.label ?? 'All Prices';

  return (
    <div className={styles.toolbar}>
      {/* Price Filter */}
      <select
        value={selectedLabel}
        onChange={(e) => {
          const range = PRICE_RANGES.find((r) => r.label === e.target.value);
          if (range) onPriceRangeChange({ min: range.min, max: range.max });
        }}
        className={styles.select}
        aria-label="Filter by price"
      >
        {PRICE_RANGES.map((r) => (
          <option key={r.label} value={r.label}>
            {r.label}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={styles.select}
        aria-label="Sort products"
      >
        <option value={SORT_OPTIONS.DEFAULT}>Sort: Default</option>
        <option value={SORT_OPTIONS.PRICE_ASC}>Price: Low → High</option>
        <option value={SORT_OPTIONS.PRICE_DESC}>Price: High → Low</option>
        <option value={SORT_OPTIONS.NAME_ASC}>Name: A → Z</option>
        <option value={SORT_OPTIONS.NAME_DESC}>Name: Z → A</option>
        <option value={SORT_OPTIONS.RATING}>Top Rated</option>
      </select>
    </div>
  );
};

export default Filters;
