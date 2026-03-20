import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';
import { FaArrowRight, FaBolt, FaStar, FaShieldAlt, FaTruck, FaHeadset } from 'react-icons/fa';

const BATCH = 8;

const categories = [
  { name: "electronics", icon: "💻", label: "Electronics" },
  { name: "jewelery", icon: "💍", label: "Jewellery" },
  { name: "men's clothing", icon: "👔", label: "Men's" },
  { name: "women's clothing", icon: "👗", label: "Women's" },
];

const features = [
  { icon: <FaTruck size={20} color="#FF6B00" />, title: "Free Delivery", desc: "On orders above ₹999" },
  { icon: <FaShieldAlt size={20} color="#FF6B00" />, title: "Secure Payment", desc: "100% safe & protected" },
  { icon: <FaStar size={20} color="#FF6B00" />, title: "Top Rated", desc: "Thousands of reviews" },
  { icon: <FaHeadset size={20} color="#FF6B00" />, title: "24/7 Support", desc: "Always here for you" },
];

const Home = () => {
  const { products, loading } = useProducts();
  const [visible, setVisible] = useState(BATCH);
  const loaderRef = useRef(null);

  const loadMore = useCallback(() => {
    setVisible(prev => Math.min(prev + BATCH, products.length));
  }, [products.length]);

  useEffect(() => {
    if (!loaderRef.current) return;
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) loadMore(); },
      { threshold: 0.1 }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore, products]);

  const visibleProducts = products.slice(0, visible);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>

      {/* ─── Hero ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #0d0d0d 0%, #1a0a00 50%, #0d0d0d 100%)',
          border: '1px solid #2a2a2a',
          borderRadius: '24px',
          padding: '80px 60px',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        {/* Background decoration */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,107,0,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.25)',
            borderRadius: '20px', padding: '6px 16px', marginBottom: '24px',
          }}
        >
          <FaBolt size={12} color="#FF6B00" />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#FF6B00', letterSpacing: '1px' }}>
            INDIA'S FASTEST GROWING STORE
          </span>
        </motion.div>

        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px, 8vw, 90px)',
          letterSpacing: '4px',
          lineHeight: 1,
          color: '#fff',
          marginBottom: '20px',
        }}>
          SHOP SMARTER.<br />
          <span style={{ color: '#FF6B00' }}>LIVE BETTER.</span>
        </h1>

        <p style={{ color: '#A0A0A0', fontSize: '16px', maxWidth: '500px', margin: '0 auto 36px', lineHeight: 1.6 }}>
          Discover thousands of products at unbeatable prices. From electronics to fashion — everything in one place.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/products" style={{
            textDecoration: 'none',
            background: '#FF6B00', color: '#fff',
            padding: '14px 32px', borderRadius: '12px',
            fontWeight: 700, fontSize: '15px',
            display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'all 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,0,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Shop Now <FaArrowRight size={13} />
          </Link>
          <Link to="/products" style={{
            textDecoration: 'none',
            background: 'transparent', color: '#fff',
            padding: '14px 32px', borderRadius: '12px',
            fontWeight: 600, fontSize: '15px',
            border: '1px solid #2a2a2a',
            transition: 'all 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6B00'; e.currentTarget.style.color = '#FF6B00'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.color = '#fff'; }}
          >
            Browse All
          </Link>
        </div>
      </motion.div>

      {/* ─── Features Strip ───────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            style={{
              background: '#0d0d0d', border: '1px solid #1a1a1a',
              borderRadius: '14px', padding: '20px',
              display: 'flex', alignItems: 'center', gap: '14px',
            }}
          >
            <div style={{ background: 'rgba(255,107,0,0.1)', borderRadius: '10px', padding: '10px', flexShrink: 0 }}>
              {f.icon}
            </div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>{f.title}</p>
              <p style={{ fontSize: '12px', color: '#555' }}>{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ─── Categories ───────────────────────────────── */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 className="section-title" style={{ fontSize: '32px' }}>SHOP BY CATEGORY</h2>
          <Link to="/products" style={{ color: '#FF6B00', fontSize: '13px', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            View All <FaArrowRight size={11} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {categories.map((cat, i) => (
            <Link key={i} to={`/products?cat=${cat.name}`} style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#181818', border: '1px solid #2a2a2a',
                borderRadius: '14px', padding: '28px 20px',
                textAlign: 'center', cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6B00'; e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.background = '#181818'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ fontSize: '36px', marginBottom: '10px' }}>{cat.icon}</div>
                <p style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>{cat.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ─── All Products (infinite scroll) ──────────── */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 className="section-title" style={{ fontSize: '32px' }}>
            ALL PRODUCTS
          </h2>
          <span style={{ color: '#555', fontSize: '13px' }}>
            {products.length} items
          </span>
        </div>

        {loading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px',
          }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ background: '#181818', border: '1px solid #1a1a1a', borderRadius: '14px', overflow: 'hidden' }}>
                <div className="shimmer" style={{ height: '220px' }} />
                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className="shimmer" style={{ height: '10px', width: '50%', borderRadius: '4px' }} />
                  <div className="shimmer" style={{ height: '14px', width: '90%', borderRadius: '4px' }} />
                  <div className="shimmer" style={{ height: '20px', width: '40%', borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '20px',
            }}>
              {visibleProducts.map((product, i) => (
                <div
                  key={product.id}
                  className="fade-in-up"
                  style={{ animationDelay: `${(i % BATCH) * 0.05}s`, animationFillMode: 'both' }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Infinite scroll loader */}
            <div ref={loaderRef} style={{ paddingTop: '40px', display: 'flex', justifyContent: 'center' }}>
              {visible < products.length ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    border: '3px solid #1a1a1a', borderTopColor: '#FF6B00',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  <span style={{ color: '#555', fontSize: '13px' }}>Loading more...</span>
                </div>
              ) : (
                <p style={{ color: '#333', fontSize: '13px' }}>You've seen everything 🎉</p>
              )}
            </div>
          </>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Home;