import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { FaSlidersH, FaTimes, FaFire, FaStar, FaTag } from 'react-icons/fa';

const BATCH = 12;

const priceRanges = [
  { min: 0, max: Infinity },
  { min: 0, max: 100 },
  { min: 100, max: 500 },
  { min: 500, max: 1000 },
  { min: 1000, max: Infinity },
];

const Products = () => {
  const { products, categories, loading } = useProducts();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [priceRange, setPriceRange] = useState('0');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(BATCH);

  const debouncedSearch = useDebounce(searchQuery, 400);
  const loaderRef = useRef(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }
    if (selectedCategory !== 'all') result = result.filter(p => p.category === selectedCategory);

    const range = priceRanges[parseInt(priceRange)];
    result = result.filter(p => p.price >= range.min && p.price <= range.max);

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating.rate - a.rating.rate); break;
      default: break;
    }
    return result;
  }, [products, debouncedSearch, selectedCategory, priceRange, sortBy]);

  useEffect(() => { setVisible(BATCH); }, [filteredProducts.length]);

  const loadMore = useCallback(() => {
    setVisible(prev => Math.min(prev + BATCH, filteredProducts.length));
  }, [filteredProducts.length]);

  useEffect(() => {
    if (!loaderRef.current) return;
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) loadMore(); },
      { threshold: 0.1 }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  const visibleProducts = filteredProducts.slice(0, visible);

  const quickFilters = [
    { label: 'Top Rated', icon: <FaStar size={11} />, action: () => setSortBy('rating'), active: sortBy === 'rating' },
    { label: 'Trending', icon: <FaFire size={11} />, action: () => setSortBy('default'), active: false },
    { label: 'Best Price', icon: <FaTag size={11} />, action: () => setSortBy('price-low'), active: sortBy === 'price-low' },
  ];

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 className="section-title" style={{ fontSize: '42px', marginBottom: '8px' }}>ALL PRODUCTS</h1>
        <p style={{ color: '#555', fontSize: '14px' }}>
          {loading ? 'Loading...' : `${filteredProducts.length} products found`}
        </p>
      </div>

      {/* Search + Quick Filters */}
      <div style={{ marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1', minWidth: '260px' }}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {quickFilters.map((qf, i) => (
            <button
              key={i}
              onClick={qf.action}
              style={{
                background: qf.active ? 'rgba(255,107,0,0.15)' : '#181818',
                border: qf.active ? '1px solid rgba(255,107,0,0.4)' : '1px solid #2a2a2a',
                borderRadius: '8px', padding: '10px 14px',
                color: qf.active ? '#FF6B00' : '#A0A0A0',
                fontSize: '13px', fontWeight: 600,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                fontFamily: "'Outfit', sans-serif",
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { if (!qf.active) { e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.color = '#fff'; } }}
              onMouseLeave={e => { if (!qf.active) { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.color = '#A0A0A0'; } }}
            >
              {qf.icon} {qf.label}
            </button>
          ))}

          {/* Toggle Filters on Mobile */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              background: showFilters ? 'rgba(255,107,0,0.15)' : '#181818',
              border: showFilters ? '1px solid rgba(255,107,0,0.4)' : '1px solid #2a2a2a',
              borderRadius: '8px', padding: '10px 14px',
              color: showFilters ? '#FF6B00' : '#A0A0A0',
              fontSize: '13px', fontWeight: 600,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.2s',
            }}
          >
            {showFilters ? <FaTimes size={11} /> : <FaSlidersH size={11} />}
            Filters
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', flexWrap: 'wrap' }}>
        {['all', ...categories].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              background: selectedCategory === cat ? '#FF6B00' : '#181818',
              border: selectedCategory === cat ? 'none' : '1px solid #2a2a2a',
              color: selectedCategory === cat ? '#fff' : '#A0A0A0',
              fontSize: '13px', fontWeight: selectedCategory === cat ? 700 : 500,
              cursor: 'pointer', textTransform: 'capitalize',
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { if (selectedCategory !== cat) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#444'; } }}
            onMouseLeave={e => { if (selectedCategory !== cat) { e.currentTarget.style.color = '#A0A0A0'; e.currentTarget.style.borderColor = '#2a2a2a'; } }}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {/* Main Layout */}
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        {/* Sidebar */}
        <div style={{
          width: '240px', flexShrink: 0,
          display: showFilters ? 'block' : 'none',
          position: 'sticky', top: '84px',
        }}>
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        {/* Products */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <ProductGrid products={visibleProducts} loading={loading} />

          {/* Infinite loader */}
          <div ref={loaderRef} style={{ paddingTop: '40px', display: 'flex', justifyContent: 'center' }}>
            {!loading && visible < filteredProducts.length ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  border: '3px solid #1a1a1a', borderTopColor: '#FF6B00',
                  animation: 'spin 0.8s linear infinite',
                }} />
                <span style={{ color: '#555', fontSize: '13px' }}>Loading more...</span>
              </div>
            ) : !loading && filteredProducts.length > 0 ? (
              <p style={{ color: '#333', fontSize: '13px' }}>All products loaded ✓</p>
            ) : null}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Products;