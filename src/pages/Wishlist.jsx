import { useCartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingBag, FaTrash } from 'react-icons/fa';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, addToCart } = useCartContext();

  const moveAllToCart = () => {
    wishlistItems.forEach(item => addToCart(item));
  };

  if (wishlistItems.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '100px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
      }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'rgba(255,61,61,0.1)', border: '1px solid rgba(255,61,61,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <FaHeart size={32} color="#FF3D3D" />
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>Your wishlist is empty</h2>
        <p style={{ color: '#555', fontSize: '15px', maxWidth: '320px' }}>
          Save items you love and come back to them anytime.
        </p>
        <Link to="/products" style={{
          background: '#FF6B00', color: '#fff', textDecoration: 'none',
          padding: '14px 32px', borderRadius: '12px', fontWeight: 700, fontSize: '15px',
          display: 'flex', alignItems: 'center', gap: '8px',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'none'; }}
        >
          <FaShoppingBag size={15} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '32px', flexWrap: 'wrap', gap: '16px',
      }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '40px' }}>MY WISHLIST</h1>
          <p style={{ color: '#555', fontSize: '14px', marginTop: '4px' }}>
            {wishlistItems.length} saved {wishlistItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={moveAllToCart}
            style={{
              background: '#FF6B00', border: 'none',
              borderRadius: '10px', padding: '10px 20px',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: 700,
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'none'; }}
          >
            <FaShoppingBag size={12} /> Move All to Cart
          </button>
          <button
            onClick={() => wishlistItems.forEach(item => removeFromWishlist(item.id))}
            style={{
              background: 'rgba(255,61,61,0.1)', border: '1px solid rgba(255,61,61,0.2)',
              borderRadius: '10px', padding: '10px 16px',
              color: '#FF3D3D', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: 600,
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,61,61,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,61,61,0.1)'}
          >
            <FaTrash size={12} /> Clear All
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '20px',
      }}>
        {wishlistItems.map((product, i) => (
          <div
            key={product.id}
            className="fade-in-up"
            style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;