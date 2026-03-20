import { useCartContext } from '../context/CartContext';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { formatPrice } from '../utils/helpers';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCartContext();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      background: '#181818',
      border: '1px solid #2a2a2a',
      borderRadius: '14px',
      padding: '16px',
      transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#333'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#2a2a2a'}
    >
      {/* Image */}
      <div style={{
        width: '90px', height: '90px',
        background: '#111', borderRadius: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        padding: '8px',
      }}>
        <img
          src={item.image}
          alt={item.title}
          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: '10px', color: '#FF6B00', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
          {item.category}
        </p>
        <h4 className="line-clamp-2" style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '12px', lineHeight: '1.4' }}>
          {item.title}
        </h4>

        {/* Qty Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1px solid #2a2a2a', borderRadius: '8px', overflow: 'hidden' }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              style={{
                width: '32px', height: '32px',
                background: 'none', border: 'none',
                color: '#A0A0A0', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2a2a2a'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#A0A0A0'; }}
            >
              <FaMinus size={10} />
            </button>
            <span style={{ padding: '0 12px', fontSize: '14px', fontWeight: 700, color: '#fff', minWidth: '32px', textAlign: 'center' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={{
                width: '32px', height: '32px',
                background: 'none', border: 'none',
                color: '#A0A0A0', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2a2a2a'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#A0A0A0'; }}
            >
              <FaPlus size={10} />
            </button>
          </div>

          <span style={{ fontSize: '12px', color: '#555' }}>
            {formatPrice(item.price)} each
          </span>
        </div>
      </div>

      {/* Price + Delete */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <p style={{ fontSize: '18px', fontWeight: 800, color: '#FF6B00', marginBottom: '12px' }}>
          {formatPrice(item.price * item.quantity)}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          style={{
            background: 'rgba(255,61,61,0.1)',
            border: '1px solid rgba(255,61,61,0.2)',
            borderRadius: '8px',
            padding: '6px 10px',
            color: '#FF3D3D',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '6px',
            fontSize: '12px', fontWeight: 600,
            fontFamily: "'Outfit', sans-serif",
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,61,61,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,61,61,0.1)'; }}
        >
          <FaTrash size={10} /> Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;