import { useState, useEffect, useMemo } from 'react';
import { getProducts, getCategories } from '../services/api';
import useDebounce from './useDebounce';

// Sort option constants – exported so Filters component can reference them
export const SORT_OPTIONS = {
  DEFAULT: 'default',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
  RATING: 'rating',
};

const useProducts = () => {
  // ── Raw data from API ──────────────────────────────────────────────────────
  const [products, setProducts] = useState([]);      // source of truth: raw API data
  const [categories, setCategories] = useState([]);

  // ── Async state ────────────────────────────────────────────────────────────
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Filter / sort state ────────────────────────────────────────────────────
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState(SORT_OPTIONS.DEFAULT);
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });

  // Debounce the search input so we don't recompute on every keystroke
  const debouncedSearch = useDebounce(search, 400);

  // ── Fetch on mount ─────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError(err.message || 'Failed to fetch products.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ── All filtering, searching & sorting is done here — NOT in components ────
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category filter
    if (category) {
      result = result.filter((p) => p.category === category);
    }

    // 2. Search filter (title + description)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // 3. Price range filter
    result = result.filter(
      (p) => p.price >= priceRange.min && p.price <= priceRange.max
    );

    // 4. Sorting
    switch (sort) {
      case SORT_OPTIONS.PRICE_ASC:
        result.sort((a, b) => a.price - b.price);
        break;
      case SORT_OPTIONS.PRICE_DESC:
        result.sort((a, b) => b.price - a.price);
        break;
      case SORT_OPTIONS.NAME_ASC:
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case SORT_OPTIONS.NAME_DESC:
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case SORT_OPTIONS.RATING:
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, category, sort, priceRange]);

  // ── Public API ─────────────────────────────────────────────────────────────
  return {
    products,           // raw, unfiltered data from API
    filteredProducts,   // derived: filtered + sorted – pass this to ProductGrid
    categories,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
    priceRange,
    setPriceRange,
  };
};

export default useProducts;
