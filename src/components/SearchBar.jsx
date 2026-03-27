import { FiSearch, FiX } from 'react-icons/fi';
import styles from './SearchBar.module.css';

// SearchBar receives value and onChange from parent
// Debouncing is handled in useProducts via useDebounce hook
const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.wrapper}>
      <FiSearch className={styles.icon} />
      <input
        type="search"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
        aria-label="Search products"
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
