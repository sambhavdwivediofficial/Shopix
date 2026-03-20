import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useCartContext } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import {
  FaHeart, FaShoppingCart, FaStar, FaArrowLeft, FaCheck,
  FaShieldAlt, FaTruck, FaUndo, FaBolt, FaMinus, FaPlus,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/helpers';
import ProductCard from '../components/ProductCard';

const StarRating = ({ rating, count }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <div style={{ display: 'flex', gap: '3px' }}>
      {[1, 2, 3, 4, 5].map(s => (
        <FaStar key={s} size={14} color={s <= Math.round(rating) ? '#FF9500' : '#2a2a2a'} />
      ))}
    </div>
    <span style={{ color: '#FF9500', fontWeight: 700, fontSize: '14px' }}>{rating}</span>
    <span style={{ color: '#555', fontSize: '13px' }}>({count} reviews)</span>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCartContext();
  const { products } = useProducts();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setAddedToCart(false);
        setQty(1);
        const res = await api.getProduct(id);
        setProduct(res.data);
      } catch {
        toast.error('Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '50%',
        border: '4px solid #1a1a1a', borderTopColor: '#FF6B00',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#555' }}>
      <p>Product not found.</p>
    </div>
  );

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAddedToCart(true);
    toast.success(`Added ${qty} item${qty > 1 ? 's' : ''} to cart!`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast[inWishlist ? 'info' : 'success'](inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  const specs = [
    { label: 'Category', value: product.category },
    { label: 'Rating', value: `${product.rating?.rate}/5` },
    { label: 'Reviews', value: `${product.rating?.count}+` },
    { label: 'Availability', value: 'In Stock' },
    { label: 'SKU', value: `SKU-${product.id.toString().padStart(5, '0')}` },
  ];

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: '#181818', border: '1px solid #2a2a2a',
          borderRadius: '10px', padding: '10px 16px',
          color: '#A0A0A0', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '8px',
          fontSize: '13px', fontWeight: 600,
          fontFamily: "'Outfit', sans-serif",
          marginBottom: '32px',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#444'; }}
        onMouseLeave={e => { e.currentTarget.style.color = '#A0A0A0'; e.currentTarget.style.borderColor = '#2a2a2a'; }}
      >
        <FaArrowLeft size={12} /> Back
      </button>

      {/* Product Main */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '48px', marginBottom: '64px',
        background: '#0d0d0d', border: '1px solid #1a1a1a',
        borderRadius: '20px', padding: '40px',
      }}>
        {/* Left: Image */}
        <div>
          <div style={{
            background: '#111', borderRadius: '16px',
            padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: '420px', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at center, rgba(255,107,0,0.05) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <img
              src={product.image}
              alt={product.title}
              style={{ maxHeight: '340px', maxWidth: '100%', objectFit: 'contain', position: 'relative', zIndex: 1 }}
            />

            {/* Wishlist badge */}
            <button
              onClick={handleWishlist}
              style={{
                position: 'absolute', top: '16px', right: '16px',
                width: '42px', height: '42px', borderRadius: '50%',
                background: inWishlist ? '#FF3D3D' : 'rgba(0,0,0,0.7)',
                border: inWishlist ? 'none' : '1px solid #333',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s', backdropFilter: 'blur(10px)',
              }}
            >
              <FaHeart size={16} color={inWishlist ? '#fff' : '#A0A0A0'} />
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '20px' }}>
            {[
              { icon: <FaTruck size={14} color="#FF6B00" />, label: 'Free Delivery' },
              { icon: <FaShieldAlt size={14} color="#FF6B00" />, label: 'Secure Pay' },
              { icon: <FaUndo size={14} color="#FF6B00" />, label: '30-day Return' },
            ].map((b, i) => (
              <div key={i} style={{
                background: '#111', border: '1px solid #1a1a1a', borderRadius: '10px',
                padding: '12px', textAlign: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
              }}>
                {b.icon}
                <span style={{ fontSize: '11px', color: '#A0A0A0', fontWeight: 500 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <span style={{
              fontSize: '11px', fontWeight: 700, color: '#FF6B00',
              textTransform: 'uppercase', letterSpacing: '1.5px',
            }}>
              {product.category}
            </span>
          </div>

          <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>
            {product.title}
          </h1>

          <StarRating rating={product.rating?.rate} count={product.rating?.count} />

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
            <span style={{ fontSize: '36px', fontWeight: 900, color: '#FF6B00' }}>
              {formatPrice(product.price)}
            </span>
            <span style={{ fontSize: '16px', color: '#333', textDecoration: 'line-through' }}>
              {formatPrice(product.price * 1.2)}
            </span>
            <span style={{
              background: 'rgba(0,200,83,0.15)', color: '#00C853',
              fontSize: '12px', fontWeight: 700, padding: '3px 8px', borderRadius: '6px',
            }}>
              17% OFF
            </span>
          </div>

          {/* Description */}
          <div style={{
            background: '#111', border: '1px solid #1a1a1a',
            borderRadius: '12px', padding: '16px',
          }}>
            <p style={{ color: '#A0A0A0', fontSize: '14px', lineHeight: 1.7 }}>
              {product.description}
            </p>
          </div>

          {/* Quantity */}
          <div>
            <p style={{ fontSize: '12px', color: '#555', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>
              Quantity
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0', width: 'fit-content', border: '1px solid #2a2a2a', borderRadius: '10px', overflow: 'hidden' }}>
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{
                  width: '40px', height: '40px', background: 'none', border: 'none',
                  color: '#A0A0A0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#A0A0A0'; }}
              >
                <FaMinus size={11} />
              </button>
              <span style={{ padding: '0 20px', fontSize: '16px', fontWeight: 700, color: '#fff' }}>{qty}</span>
              <button
                onClick={() => setQty(q => q + 1)}
                style={{
                  width: '40px', height: '40px', background: 'none', border: 'none',
                  color: '#A0A0A0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#A0A0A0'; }}
              >
                <FaPlus size={11} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1,
                background: addedToCart ? '#00C853' : '#FF6B00',
                border: 'none', borderRadius: '12px',
                padding: '14px 24px', cursor: 'pointer',
                color: '#fff', fontWeight: 700, fontSize: '15px',
                fontFamily: "'Outfit', sans-serif",
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { if (!addedToCart) { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,0,0.4)'; } }}
              onMouseLeave={e => { if (!addedToCart) { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; } }}
            >
              {addedToCart ? <><FaCheck size={14} /> Added!</> : <><FaShoppingCart size={14} /> Add to Cart</>}
            </button>

            <button
              onClick={handleWishlist}
              style={{
                padding: '14px 18px', borderRadius: '12px',
                background: inWishlist ? 'rgba(255,61,61,0.15)' : '#181818',
                border: inWishlist ? '1px solid rgba(255,61,61,0.4)' : '1px solid #2a2a2a',
                color: inWishlist ? '#FF3D3D' : '#A0A0A0',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { if (!inWishlist) { e.currentTarget.style.borderColor = '#FF3D3D'; e.currentTarget.style.color = '#FF3D3D'; } }}
              onMouseLeave={e => { if (!inWishlist) { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.color = '#A0A0A0'; } }}
            >
              <FaHeart size={16} />
            </button>
          </div>

          {/* Buy Now */}
          <button
            onClick={() => { addToCart(product, qty); navigate('/checkout'); }}
            style={{
              background: 'transparent',
              border: '1px solid #FF6B00',
              borderRadius: '12px', padding: '14px 24px',
              color: '#FF6B00', fontWeight: 700, fontSize: '15px',
              cursor: 'pointer', fontFamily: "'Outfit', sans-serif",
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,0,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            <FaBolt size={13} /> Buy Now
          </button>
        </div>
      </div>

      {/* Product Specifications */}
      <div style={{
        background: '#0d0d0d', border: '1px solid #1a1a1a',
        borderRadius: '20px', padding: '32px',
        marginBottom: '48px',
      }}>
        <h2 className="section-title" style={{ fontSize: '28px', marginBottom: '24px' }}>PRODUCT DETAILS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
          {specs.map((spec, i) => (
            <div key={i} style={{
              background: '#111', border: '1px solid #1a1a1a',
              borderRadius: '12px', padding: '16px',
            }}>
              <p style={{ fontSize: '11px', color: '#555', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', fontWeight: 600 }}>
                {spec.label}
              </p>
              <p style={{ color: '#fff', fontSize: '14px', fontWeight: 600, textTransform: 'capitalize' }}>
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{
        background: '#0d0d0d', border: '1px solid #1a1a1a',
        borderRadius: '20px', padding: '32px',
        marginBottom: '48px',
      }}>
        <h2 className="section-title" style={{ fontSize: '28px', marginBottom: '24px' }}>CUSTOMER REVIEWS</h2>

        {/* Rating Summary */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '56px', fontWeight: 900, color: '#FF9500', lineHeight: 1 }}>{product.rating?.rate}</p>
            <div style={{ display: 'flex', gap: '3px', justifyContent: 'center', margin: '6px 0' }}>
              {[1,2,3,4,5].map(s => (
                <FaStar key={s} size={16} color={s <= Math.round(product.rating?.rate) ? '#FF9500' : '#2a2a2a'} />
              ))}
            </div>
            <p style={{ color: '#555', fontSize: '12px' }}>{product.rating?.count} reviews</p>
          </div>

          {/* Rating bars */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            {[5,4,3,2,1].map(star => {
              const pct = star === Math.round(product.rating?.rate) ? 60 : star === Math.round(product.rating?.rate) - 1 ? 25 : star > 3 ? 10 : 5;
              return (
                <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ color: '#555', fontSize: '12px', width: '12px', textAlign: 'right' }}>{star}</span>
                  <FaStar size={10} color="#FF9500" />
                  <div style={{ flex: 1, height: '6px', background: '#1a1a1a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: '#FF9500', borderRadius: '3px', transition: 'width 0.5s ease' }} />
                  </div>
                  <span style={{ color: '#555', fontSize: '11px', width: '30px' }}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fake Reviews */}
        {[
          { name: 'Rahul M.', rating: 5, text: 'Excellent quality! Exactly as described. Fast delivery and great packaging.', date: '2 days ago' },
          { name: 'Priya S.', rating: 4, text: 'Very good product. Worth the price. Would definitely recommend to others.', date: '1 week ago' },
          { name: 'Ankit K.', rating: 5, text: 'Amazing product! Exceeded my expectations. Will buy again.', date: '2 weeks ago' },
        ].map((rev, i) => (
          <div key={i} style={{
            background: '#111', border: '1px solid #1a1a1a',
            borderRadius: '12px', padding: '20px', marginBottom: '12px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{rev.name}</p>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1,2,3,4,5].map(s => <FaStar key={s} size={11} color={s <= rev.rating ? '#FF9500' : '#2a2a2a'} />)}
                </div>
              </div>
              <span style={{ color: '#555', fontSize: '12px' }}>{rev.date}</span>
            </div>
            <p style={{ color: '#A0A0A0', fontSize: '13px', lineHeight: 1.6 }}>{rev.text}</p>
          </div>
        ))}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="section-title" style={{ fontSize: '32px', marginBottom: '24px' }}>
            YOU MAY ALSO LIKE
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px',
          }}>
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ProductDetails;