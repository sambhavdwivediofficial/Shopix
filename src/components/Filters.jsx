import { FaFilter, FaTimes } from 'react-icons/fa';

const Filters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  sortBy,
  onSortChange,
  minRating,
  onRatingChange,
}) => {
  const priceRanges = [
    { label: 'All Prices', min: 0, max: Infinity },
    { label: 'Under ₹8,300', min: 0, max: 100 },
    { label: '₹8,300 – ₹41,500', min: 100, max: 500 },
    { label: '₹41,500 – ₹83,000', min: 500, max: 1000 },
    { label: 'Over ₹83,000', min: 1000, max: Infinity },
  ];

  const sortOptions = [
    { value: 'default', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
  ];

  const hasActiveFilters = selectedCategory !== 'all' || priceRange !== '0' || sortBy !== 'default';

  const resetAll = () => {
    onCategoryChange('all');
    onPriceChange('0');
    onSortChange('default');
    if (onRatingChange) onRatingChange(0);
  };

  const labelStyle = {
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    color: '#555',
    textTransform: 'uppercase',
    marginBottom: '10px',
    display: 'block',
  };

  const sectionStyle = {
    padding: '20px 0',
    borderBottom: '1px solid #1a1a1a',
  };

  return (
    <div style={{
      background: '#0d0d0d',
      border: '1px solid #1a1a1a',
      borderRadius: '14px',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid #1a1a1a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaFilter size={12} color="#FF6B00" />
          <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff', letterSpacing: '0.5px' }}>Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetAll}
            style={{
              background: 'none', border: 'none',
              color: '#FF6B00', fontSize: '12px', fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <FaTimes size={10} /> Reset
          </button>
        )}
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Sort By */}
        <div style={sectionStyle}>
          <label style={labelStyle}>Sort By</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => onSortChange(opt.value)}
                style={{
                  background: sortBy === opt.value ? 'rgba(255,107,0,0.12)' : 'none',
                  border: sortBy === opt.value ? '1px solid rgba(255,107,0,0.3)' : '1px solid transparent',
                  borderRadius: '8px',
                  color: sortBy === opt.value ? '#FF6B00' : '#A0A0A0',
                  fontSize: '13px',
                  fontWeight: sortBy === opt.value ? 600 : 400,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (sortBy !== opt.value) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#333'; } }}
                onMouseLeave={e => { if (sortBy !== opt.value) { e.currentTarget.style.color = '#A0A0A0'; e.currentTarget.style.borderColor = 'transparent'; } }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div style={sectionStyle}>
          <label style={labelStyle}>Category</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {['all', ...categories].map(cat => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                style={{
                  background: selectedCategory === cat ? 'rgba(255,107,0,0.12)' : 'none',
                  border: selectedCategory === cat ? '1px solid rgba(255,107,0,0.3)' : '1px solid transparent',
                  borderRadius: '8px',
                  color: selectedCategory === cat ? '#FF6B00' : '#A0A0A0',
                  fontSize: '13px',
                  fontWeight: selectedCategory === cat ? 600 : 400,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'all 0.2s',
                  textTransform: 'capitalize',
                }}
                onMouseEnter={e => { if (selectedCategory !== cat) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#333'; } }}
                onMouseLeave={e => { if (selectedCategory !== cat) { e.currentTarget.style.color = '#A0A0A0'; e.currentTarget.style.borderColor = 'transparent'; } }}
              >
                {cat === 'all' ? 'All Products' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div style={{ ...sectionStyle, borderBottom: 'none' }}>
          <label style={labelStyle}>Price Range</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {priceRanges.map((range, idx) => (
              <button
                key={idx}
                onClick={() => onPriceChange(String(idx))}
                style={{
                  background: priceRange === String(idx) ? 'rgba(255,107,0,0.12)' : 'none',
                  border: priceRange === String(idx) ? '1px solid rgba(255,107,0,0.3)' : '1px solid transparent',
                  borderRadius: '8px',
                  color: priceRange === String(idx) ? '#FF6B00' : '#A0A0A0',
                  fontSize: '13px',
                  fontWeight: priceRange === String(idx) ? 600 : 400,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (priceRange !== String(idx)) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#333'; } }}
                onMouseLeave={e => { if (priceRange !== String(idx)) { e.currentTarget.style.color = '#A0A0A0'; e.currentTarget.style.borderColor = 'transparent'; } }}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;