import ProductCard from './ProductCard';

const SkeletonCard = () => (
  <div style={{
    background: '#181818',
    border: '1px solid #1a1a1a',
    borderRadius: '14px',
    overflow: 'hidden',
  }}>
    <div className="shimmer" style={{ height: '220px', background: '#111' }} />
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div className="shimmer" style={{ height: '10px', width: '50%', borderRadius: '4px' }} />
      <div className="shimmer" style={{ height: '14px', width: '90%', borderRadius: '4px' }} />
      <div className="shimmer" style={{ height: '14px', width: '70%', borderRadius: '4px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
        <div className="shimmer" style={{ height: '20px', width: '40%', borderRadius: '4px' }} />
        <div className="shimmer" style={{ height: '32px', width: '30%', borderRadius: '8px' }} />
      </div>
    </div>
  </div>
);

const ProductGrid = ({ products, loading, columns = 4 }) => {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fill, minmax(220px, 1fr))`,
    gap: '20px',
  };

  if (loading) {
    return (
      <div style={gridStyle}>
        {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '80px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
      }}>
        <div style={{ fontSize: '48px' }}></div>
        <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 600 }}>No products found</h3>
        <p style={{ color: '#555', fontSize: '14px' }}>Try adjusting your filters or search query</p>
      </div>
    );
  }

  return (
    <div style={gridStyle}>
      {products.map((product, i) => (
        <div
          key={product.id}
          className="fade-in-up"
          style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s`, animationFillMode: 'both' }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;