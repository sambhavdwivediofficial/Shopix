import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/helpers';
import { FaShoppingBag, FaBolt, FaTag, FaTrash } from 'react-icons/fa';

const Cart = () => {
  const { cartItems, cartTotal, clearCart } = useCartContext();
  const tax = cartTotal * 0.18;
  const delivery = cartTotal * 83 > 999 ? 0 : 49;
  const total = cartTotal + cartTotal * 0.18;

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div style={{ fontSize: '64px' }}>🛒</div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>Your cart is empty</h2>
        <p style={{ color: '#555', fontSize: '15px' }}>Looks like you haven't added anything yet.</p>
        <Link to="/products" style={{
          background: '#FF6B00', color: '#fff', textDecoration: 'none',
          padding: '14px 32px', borderRadius: '12px', fontWeight: 700, fontSize: '15px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          <FaShoppingBag size={15} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 className="section-title" style={{ fontSize: '40px' }}>
          SHOPPING CART
          <span style={{ fontSize: '16px', fontWeight: 400, color: '#555', fontFamily: "'Outfit', sans-serif", letterSpacing: 0, marginLeft: '12px' }}>
            ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
          </span>
        </h1>
        <button
          onClick={clearCart}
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
          <FaTrash size={12} /> Clear Cart
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '28px', alignItems: 'start' }}>
        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {cartItems.map(item => <CartItem key={item.id} item={item} />)}
        </div>

        {/* Order Summary */}
        <div style={{
          background: '#0d0d0d', border: '1px solid #1a1a1a',
          borderRadius: '20px', padding: '28px',
          position: 'sticky', top: '84px',
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginBottom: '24px' }}>Order Summary</h3>

          {/* Promo code */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <FaTag size={12} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                <input
                  placeholder="Promo code"
                  style={{
                    width: '100%', padding: '10px 12px 10px 32px',
                    background: '#111', border: '1px solid #2a2a2a',
                    borderRadius: '8px', color: '#fff', fontSize: '13px',
                    fontFamily: "'Outfit', sans-serif",
                  }}
                />
              </div>
              <button style={{
                background: '#FF6B00', border: 'none', borderRadius: '8px',
                padding: '10px 14px', color: '#fff', fontWeight: 700, fontSize: '12px',
                cursor: 'pointer', fontFamily: "'Outfit', sans-serif",
                whiteSpace: 'nowrap',
              }}>
                Apply
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: '#A0A0A0' }}>Subtotal</span>
              <span style={{ color: '#fff', fontWeight: 600 }}>{formatPrice(cartTotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: '#A0A0A0' }}>GST (18%)</span>
              <span style={{ color: '#fff', fontWeight: 600 }}>{formatPrice(tax)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: '#A0A0A0' }}>Delivery</span>
              <span style={{ color: delivery === 0 ? '#00C853' : '#fff', fontWeight: 600 }}>
                {delivery === 0 ? 'FREE' : `₹${delivery}`}
              </span>
            </div>
            <div style={{
              borderTop: '1px solid #2a2a2a', paddingTop: '16px',
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '16px' }}>Total</span>
              <span style={{ color: '#FF6B00', fontWeight: 900, fontSize: '20px' }}>{formatPrice(total)}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              background: '#FF6B00', color: '#fff', textDecoration: 'none',
              padding: '14px 24px', borderRadius: '12px', fontWeight: 700, fontSize: '15px',
              marginTop: '20px', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,0,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <FaBolt size={14} /> Proceed to Checkout
          </Link>

          <Link to="/products" style={{
            display: 'block', textAlign: 'center', color: '#555',
            fontSize: '13px', textDecoration: 'none', marginTop: '12px',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#A0A0A0'}
            onMouseLeave={e => e.currentTarget.style.color = '#555'}
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;