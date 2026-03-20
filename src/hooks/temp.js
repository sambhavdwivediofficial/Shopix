import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

const LIMIT = 12;
const DUMMYJSON = 'https://dummyjson.com/products';

// Map FakeStore categories to DummyJSON categories
const CATEGORY_MAP = {
  'all': null,
  'electronics': 'smartphones',
  'jewelery': 'womens-jewellery',
  "men's clothing": 'mens-shirts',
  "women's clothing": 'womens-dresses',
};

// All DummyJSON categories for unlimited variety
const ALL_DUMMYJSON_CATS = [
  'smartphones', 'laptops', 'tablets', 'mobile-accessories',
  'mens-shirts', 'mens-shoes', 'mens-watches',
  'womens-dresses', 'womens-shoes', 'womens-watches', 'womens-jewellery', 'womens-bags',
  'fragrances', 'skincare', 'beauty',
  'furniture', 'home-decoration', 'kitchen-accessories',
  'sports-accessories', 'sunglasses', 'tops',
];

export const useInfiniteProducts = (category = 'all') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);
  const [catIndex, setCatIndex] = useState(0);
  const abortRef = useRef(null);

  const fetchPage = useCallback(async (pageNum, catIdx, currentProducts, cat) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    try {
      let url = '';
      const skip = pageNum * LIMIT;

      if (cat === 'all') {
        // Rotate through all categories for variety
        const activeCat = ALL_DUMMYJSON_CATS[catIdx % ALL_DUMMYJSON_CATS.length];
        const catSkip = pageNum > 0 ? 0 : 0;
        url = `${DUMMYJSON}/category/${activeCat}?limit=${LIMIT}&skip=${catSkip}`;
      } else {
        const mappedCat = CATEGORY_MAP[cat] || cat;
        url = `${DUMMYJSON}/category/${mappedCat}?limit=${LIMIT}&skip=${skip}`;
      }

      const res = await axios.get(url, { signal: abortRef.current.signal });
      const newProducts = res.data.products || [];
      const total = res.data.total || 0;

      if (newProducts.length === 0) {
        if (cat === 'all') {
          // Move to next category
          setCatIndex(prev => prev + 1);
          setPage(0);
          setHasMore(true);
        } else {
          setHasMore(false);
        }
      } else {
        // Normalize product shape to match FakeStore format
        const normalized = newProducts.map(p => ({
          id: `dj-${p.id}`,
          title: p.title,
          price: Math.round(p.price / 83 * 10) / 10, // INR to USD for formatPrice consistency
          description: p.description,
          category: p.category,
          image: p.thumbnail,
          images: p.images || [p.thumbnail],
          rating: { rate: p.rating, count: p.stock * 3 },
          brand: p.brand,
          discountPercentage: p.discountPercentage,
          stock: p.stock,
          tags: p.tags || [],
        }));

        setProducts(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const unique = normalized.filter(p => !existingIds.has(p.id));
          return [...prev, ...unique];
        });

        if (cat === 'all') {
          // After each category batch, prepare to move to next
          setHasMore(true);
        } else {
          const fetched = (pageNum + 1) * LIMIT;
          setHasMore(fetched < total);
        }
      }
    } catch (err) {
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        console.error('Fetch error:', err);
        setHasMore(false);
      }
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  // Reset on category change
  useEffect(() => {
    setProducts([]);
    setPage(0);
    setCatIndex(0);
    setHasMore(true);
    setInitialLoading(true);
    fetchPage(0, 0, [], category);
  }, [category]);

  // Load more
  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    if (category === 'all') {
      const nextCatIdx = catIndex + 1;
      setCatIndex(nextCatIdx);
      fetchPage(0, nextCatIdx, products, category);
    } else {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPage(nextPage, catIndex, products, category);
    }
  }, [loading, hasMore, category, catIndex, page, products, fetchPage]);

  return { products, loading, initialLoading, hasMore, loadMore };
};