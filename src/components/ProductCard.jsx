import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { FaHeart, FaShoppingCart, FaStar, FaFire, FaCheck } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/helpers';
import { useState } from 'react';

const StarRating = ({ rating }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[1, 2, 3, 4, 5].map(star => (
        <FaStar
          key={star}
          size={11}
          color={star <= Math.round(rating) ? '#FF9500' : '#2a2a2a'}
        />
      ))}
    </div>
  );
};

const ProductCard = ({ product, style = {} }) => {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCartContext();
  const [adding, setAdding] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addToCart(product);
    toast.success('Added to cart!');
    setTimeout(() => setAdding(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast[inWishlist ? 'info' : 'success'](inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const isHot = product.rating?.count > 300;

  return (
    <Link
      to={`/products/${product.id}`}
      style={{ textDecoration: 'none', display: 'block', ...style }}
    >
      <div
        className="product-card"
        style={{ borderRadius: '14px', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Image Container */}
        <div style={{ position: 'relative', background: '#111', borderRadius: '14px 14px 0 0', overflow: 'hidden', padding: '20px', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: '160px', maxWidth: '100%', objectFit: 'contain', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />

          {/* Wishlist btn */}
          <button
            onClick={handleWishlist}
            style={{
              position: 'absolute', top: '12px', right: '12px',
              width: '34px', height: '34px', borderRadius: '50%',
              background: inWishlist ? '#FF3D3D' : 'rgba(0,0,0,0.7)',
              border: inWishlist ? 'none' : '1px solid #333',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(8px)',
            }}
            onMouseEnter={e => { if (!inWishlist) e.currentTarget.style.borderColor = '#FF3D3D'; }}
            onMouseLeave={e => { if (!inWishlist) e.currentTarget.style.borderColor = '#333'; }}
          >
            <FaHeart size={13} color={inWishlist ? '#fff' : '#A0A0A0'} />
          </button>

          {/* Hot badge */}
          {isHot && (
            <div style={{
              position: 'absolute', top: '12px', left: '12px',
              background: '#FF6B00',
              borderRadius: '6px', padding: '3px 8px',
              display: 'flex', alignItems: 'center', gap: '4px',
            }}>
              <FaFire size={9} color="#fff" />
              <span style={{ fontSize: '10px', fontWeight: 700, color: '#fff', letterSpacing: '0.5px' }}>HOT</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{
            fontSize: '10px', fontWeight: 600, color: '#FF6B00',
            textTransform: 'uppercase', letterSpacing: '1px',
          }}>
            {product.category}
          </span>

          <h3 className="line-clamp-2" style={{
            fontSize: '14px', fontWeight: 600, color: '#fff',
            lineHeight: '1.4', flex: 1,
          }}>
            {product.title}
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <StarRating rating={product.rating?.rate || 0} />
            <span style={{ fontSize: '12px', color: '#555' }}>
              ({product.rating?.count || 0})
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#FF6B00' }}>
              {formatPrice(product.price)}
            </span>

            <button
              onClick={handleAddToCart}
              style={{
                background: inCart ? '#00C853' : adding ? '#FF9500' : '#FF6B00',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 14px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: '12px', fontWeight: 700,
                color: '#fff',
                fontFamily: "'Outfit', sans-serif",
                transition: 'all 0.2s ease',
                transform: adding ? 'scale(0.95)' : 'scale(1)',
              }}
              onMouseEnter={e => { if (!inCart) e.currentTarget.style.background = '#FF9500'; }}
              onMouseLeave={e => { if (!inCart) e.currentTarget.style.background = adding ? '#FF9500' : '#FF6B00'; }}
            >
              {inCart ? <FaCheck size={11} /> : <FaShoppingCart size={11} />}
              {inCart ? 'Added' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;