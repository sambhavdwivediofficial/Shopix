import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCartContext } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/helpers';
import { useState } from 'react';
import {
  FaShoppingBag, FaLock, FaCreditCard, FaCheckCircle,
  FaMapMarkerAlt, FaUser, FaMobile, FaTag,
} from 'react-icons/fa';

const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required').min(10, 'Min 10 digits'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  pinCode: yup.string().required('PIN code is required').min(6, 'Must be 6 digits'),
  cardNumber: yup.string().required('Card number is required').min(16, 'Must be 16 digits'),
  expiryDate: yup.string().required('Expiry date is required'),
  cvv: yup.string().required('CVV is required').min(3, 'Must be 3 digits'),
  nameOnCard: yup.string().required('Name on card is required'),
});

const InputField = ({ label, icon, error, ...props }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <label style={{ fontSize: '11px', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>
      {label}
    </label>
    <div style={{ position: 'relative' }}>
      {icon && (
        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none', zIndex: 1 }}>
          {icon}
        </span>
      )}
      <input
        {...props}
        style={{
          width: '100%',
          padding: icon ? '12px 12px 12px 38px' : '12px',
          background: '#111',
          border: `1px solid ${error ? 'rgba(255,61,61,0.5)' : '#2a2a2a'}`,
          borderRadius: '10px',
          color: '#fff',
          fontSize: '14px',
          fontFamily: "'Outfit', sans-serif",
          transition: 'border-color 0.2s',
          boxSizing: 'border-box',
        }}
        onFocus={e => e.target.style.borderColor = error ? 'rgba(255,61,61,0.8)' : '#FF6B00'}
        onBlur={e => e.target.style.borderColor = error ? 'rgba(255,61,61,0.5)' : '#2a2a2a'}
      />
    </div>
    {error && (
      <span style={{ fontSize: '11px', color: '#FF3D3D', display: 'flex', alignItems: 'center', gap: '4px' }}>
        ⚠ {error}
      </span>
    )}
  </div>
);

const SectionTitle = ({ icon, title, step }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
    <div style={{
      width: '32px', height: '32px', borderRadius: '50%',
      background: 'rgba(255,107,0,0.15)', border: '1px solid rgba(255,107,0,0.3)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '13px', fontWeight: 800, color: '#FF6B00',
    }}>
      {step}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ color: '#FF6B00' }}>{icon}</span>
      <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#fff' }}>{title}</h3>
    </div>
  </div>
);

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCartContext();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const tax = cartTotal * 0.18;
  const total = cartTotal + tax;

  const onSubmit = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1800));
    setPlaced(true);
    setPlacing(false);
    toast.success('🎉 Order placed successfully!');
    setTimeout(() => { clearCart(); navigate('/'); }, 2500);
  };

  if (cartItems.length === 0 && !placed) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div style={{ fontSize: '64px' }}>🛒</div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>Your cart is empty</h2>
        <Link to="/products" style={{
          background: '#FF6B00', color: '#fff', textDecoration: 'none',
          padding: '14px 32px', borderRadius: '12px', fontWeight: 700,
        }}>
          <FaShoppingBag style={{ marginRight: '8px' }} /> Start Shopping
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div style={{
        textAlign: 'center', padding: '100px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px',
      }}>
        <div style={{
          width: '90px', height: '90px', borderRadius: '50%',
          background: 'rgba(0,200,83,0.15)', border: '2px solid rgba(0,200,83,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'pulseGreen 1s ease infinite',
        }}>
          <FaCheckCircle size={40} color="#00C853" />
        </div>
        <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#fff', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '2px' }}>
          ORDER PLACED!
        </h2>
        <p style={{ color: '#A0A0A0', fontSize: '15px' }}>
          Thank you! Your order is confirmed. Redirecting...
        </p>
        <style>{`@keyframes pulseGreen { 0%,100%{box-shadow:0 0 0 0 rgba(0,200,83,0.4)} 50%{box-shadow:0 0 0 16px rgba(0,200,83,0)} }`}</style>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 className="section-title" style={{ fontSize: '40px' }}>CHECKOUT</h1>
        <p style={{ color: '#555', fontSize: '14px', marginTop: '4px' }}>
          Complete your order securely
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '28px', alignItems: 'start' }}>

          {/* Left: Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Personal Info */}
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: '20px', padding: '28px' }}>
              <SectionTitle step="1" icon={<FaUser size={13} />} title="Personal Information" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <InputField label="First Name" icon={<FaUser size={12} />} placeholder="Name" error={errors.firstName?.message} {...register('firstName')} />
                <InputField label="Last Name" placeholder="Last Name" error={errors.lastName?.message} {...register('lastName')} />
                <InputField label="Email Address" type="email" placeholder="email@example.com" error={errors.email?.message} {...register('email')} />
                <InputField label="Phone Number" icon={<FaMobile size={12} />} placeholder="1234567890" error={errors.phone?.message} {...register('phone')} />
              </div>
            </div>

            {/* Delivery Address */}
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: '20px', padding: '28px' }}>
              <SectionTitle step="2" icon={<FaMapMarkerAlt size={13} />} title="Delivery Address" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <InputField label="Full Address" icon={<FaMapMarkerAlt size={12} />} placeholder="House no, Street, Area" error={errors.address?.message} {...register('address')} />
                </div>
                <InputField label="City" placeholder="City" error={errors.city?.message} {...register('city')} />
                <InputField label="State" placeholder="State" error={errors.state?.message} {...register('state')} />
                <InputField label="PIN Code" placeholder="PIN Code" error={errors.pinCode?.message} {...register('pinCode')} />
              </div>
            </div>

            {/* Payment */}
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: '20px', padding: '28px' }}>
              <SectionTitle step="3" icon={<FaCreditCard size={13} />} title="Payment Details" />

              {/* Card type badges */}
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                {['VISA', 'MC', 'AMEX', 'UPI'].map(card => (
                  <div key={card} style={{
                    background: '#111', border: '1px solid #2a2a2a',
                    borderRadius: '6px', padding: '4px 10px',
                    fontSize: '11px', fontWeight: 800, color: '#555',
                    letterSpacing: '0.5px',
                  }}>
                    {card}
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <InputField
                    label="Card Number"
                    icon={<FaCreditCard size={12} />}
                    placeholder="1234 5678 9012 3456"
                    maxLength={16}
                    error={errors.cardNumber?.message}
                    {...register('cardNumber')}
                  />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <InputField label="Name on Card" icon={<FaUser size={12} />} placeholder="Full Name" error={errors.nameOnCard?.message} {...register('nameOnCard')} />
                </div>
                <InputField label="Expiry Date" placeholder="MM/YY" maxLength={5} error={errors.expiryDate?.message} {...register('expiryDate')} />
                <InputField label="CVV" placeholder="•••" maxLength={3} type="password" error={errors.cvv?.message} {...register('cvv')} />
              </div>

              {/* Security note */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'rgba(0,200,83,0.06)', border: '1px solid rgba(0,200,83,0.15)',
                borderRadius: '8px', padding: '10px 14px', marginTop: '16px',
              }}>
                <FaLock size={11} color="#00C853" />
                <span style={{ fontSize: '12px', color: '#555' }}>
                  Your payment info is encrypted and secure
                </span>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div style={{
            background: '#0d0d0d', border: '1px solid #1a1a1a',
            borderRadius: '20px', padding: '28px',
            position: 'sticky', top: '84px',
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginBottom: '20px' }}>
              Order Summary
            </h3>

            {/* Items list */}
            <div style={{
              maxHeight: '240px', overflowY: 'auto',
              display: 'flex', flexDirection: 'column', gap: '12px',
              marginBottom: '20px',
              paddingRight: '4px',
            }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{
                    width: '48px', height: '48px', background: '#111',
                    borderRadius: '8px', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '6px',
                  }}>
                    <img src={item.image} alt={item.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="line-clamp-1" style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>{item.title}</p>
                    <p style={{ fontSize: '11px', color: '#555' }}>Qty: {item.quantity}</p>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#FF6B00', flexShrink: 0 }}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <FaTag size={11} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                <input placeholder="Promo code" style={{ width: '100%', padding: '10px 10px 10px 30px', background: '#111', border: '1px solid #2a2a2a', borderRadius: '8px', color: '#fff', fontSize: '12px', fontFamily: "'Outfit', sans-serif" }} />
              </div>
              <button type="button" style={{ background: '#181818', border: '1px solid #2a2a2a', borderRadius: '8px', padding: '10px 12px', color: '#A0A0A0', fontWeight: 700, fontSize: '12px', cursor: 'pointer', fontFamily: "'Outfit', sans-serif" }}>
                Apply
              </button>
            </div>

            {/* Price breakdown */}
            <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: '#A0A0A0' }}>Subtotal</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>{formatPrice(cartTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: '#A0A0A0' }}>GST (18%)</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>{formatPrice(tax)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: '#A0A0A0' }}>Delivery</span>
                <span style={{ color: '#00C853', fontWeight: 600 }}>FREE</span>
              </div>
              <div style={{
                borderTop: '1px solid #2a2a2a', paddingTop: '12px',
                display: 'flex', justifyContent: 'space-between',
              }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: '15px' }}>Total</span>
                <span style={{ color: '#FF6B00', fontWeight: 900, fontSize: '22px' }}>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              type="submit"
              disabled={placing}
              style={{
                width: '100%', marginTop: '20px',
                background: placing ? '#333' : '#FF6B00',
                border: 'none', borderRadius: '12px',
                padding: '16px', cursor: placing ? 'not-allowed' : 'pointer',
                color: '#fff', fontWeight: 800, fontSize: '15px',
                fontFamily: "'Outfit', sans-serif",
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { if (!placing) { e.currentTarget.style.background = '#FF9500'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,0,0.4)'; } }}
              onMouseLeave={e => { if (!placing) { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; } }}
            >
              {placing ? (
                <>
                  <div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                  Placing Order...
                </>
              ) : (
                <>
                  <FaLock size={13} /> Place Order · {formatPrice(total)}
                </>
              )}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '12px' }}>
              <FaLock size={10} color="#555" />
              <span style={{ fontSize: '11px', color: '#555' }}>256-bit SSL encrypted checkout</span>
            </div>
          </div>
        </div>
      </form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Checkout;