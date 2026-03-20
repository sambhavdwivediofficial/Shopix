import { Link, useLocation } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { FaShoppingCart, FaHeart, FaHome, FaStore, FaBolt, FaBars, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { cartCount, wishlistItems } = useCartContext();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [vw, setVw] = useState(window.innerWidth);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); };
  }, []);

  /* close menu on route change */
  useEffect(() => setMenuOpen(false), [location]);

  const isMobile = vw <= 425;
  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navLinks = [
    { path:'/', label:'Home', icon:<FaHome size={14}/> },
    { path:'/products', label:'Products', icon:<FaStore size={14}/> },
  ];

  const iconBtn = (active) => ({
    textDecoration:'none',
    position:'relative',
    display:'flex', alignItems:'center', justifyContent:'center',
    width: isMobile ? '36px' : '40px',
    height: isMobile ? '36px' : '40px',
    borderRadius:'9px',
    background: active ? 'rgba(255,107,0,.15)' : '#111',
    border: active ? '1px solid rgba(255,107,0,.4)' : '1px solid #222',
    color: active ? '#FF6B00' : '#A0A0A0',
    transition:'all .2s ease',
    flexShrink:0,
  });

  return (
    <>
      <nav style={{
        background: scrolled ? 'rgba(0,0,0,0.96)' : '#000',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom:'1px solid #1a1a1a',
        position:'sticky', top:0, zIndex:1000,
        transition:'all .3s ease',
      }}>
        <div style={{ maxWidth:'1400px', margin:'0 auto', padding: isMobile ? '0 14px' : '0 24px' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height: isMobile ? '56px' : '64px' }}>

            {/* Logo */}
            <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:'7px' }}>
              <div style={{
                background:'#FF6B00', width: isMobile ? '26px' : '30px', height: isMobile ? '26px' : '30px',
                borderRadius:'7px', display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <FaBolt color="#fff" size={isMobile ? 12 : 14}/>
              </div>
              <span style={{
                fontFamily:"'Bebas Neue',sans-serif",
                fontSize: isMobile ? '22px' : '26px',
                letterSpacing:'3px', color:'#fff', lineHeight:1,
              }}>SHOPIX</span>
            </Link>

            {/* Desktop nav links */}
            {!isMobile && (
              <div style={{ display:'flex', alignItems:'center', gap:'28px' }}>
                {navLinks.map(({ path, label, icon }) => (
                  <Link key={path} to={path} style={{
                    textDecoration:'none',
                    display:'flex', alignItems:'center', gap:'6px',
                    fontSize:'14px', fontWeight:500,
                    color: isActive(path) ? '#FF6B00' : '#A0A0A0',
                    position:'relative', paddingBottom:'4px',
                    transition:'color .2s',
                  }}>
                    {icon}{label}
                    {isActive(path) && (
                      <span style={{
                        position:'absolute', bottom:0, left:0, right:0,
                        height:'2px', background:'#FF6B00', borderRadius:'2px',
                      }}/>
                    )}
                  </Link>
                ))}
              </div>
            )}

            {/* Right icons */}
            <div style={{ display:'flex', alignItems:'center', gap: isMobile ? '6px' : '8px' }}>

              {/* Wishlist */}
              <Link to="/wishlist" style={iconBtn(isActive('/wishlist'))}>
                <FaHeart size={isMobile ? 14 : 16}/>
                {wishlistItems.length > 0 && (
                  <span style={{
                    position:'absolute', top:'-5px', right:'-5px',
                    background:'#FF3D3D', color:'#fff',
                    fontSize:'9px', fontWeight:700,
                    width:'16px', height:'16px', borderRadius:'50%',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    border:'2px solid #000',
                  }}>{wishlistItems.length}</span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" style={{
                textDecoration:'none',
                display:'flex', alignItems:'center', gap: isMobile ? '5px' : '8px',
                padding: isMobile ? '0 12px' : '0 16px',
                height: isMobile ? '36px' : '40px',
                borderRadius:'9px', background:'#FF6B00', color:'#fff',
                fontWeight:700, fontSize: isMobile ? '12px' : '14px',
                transition:'all .2s ease', flexShrink:0,
              }}>
                <FaShoppingCart size={isMobile ? 13 : 15}/>
                {!isMobile && <span>Cart</span>}
                {cartCount > 0 && (
                  <span style={{
                    background:'#000', color:'#FF6B00',
                    fontSize:'10px', fontWeight:800,
                    padding:'1px 5px', borderRadius:'20px',
                    minWidth:'18px', textAlign:'center',
                  }}>{cartCount}</span>
                )}
              </Link>

              {/* Hamburger (mobile only) */}
              {isMobile && (
                <button onClick={() => setMenuOpen(o => !o)} style={{
                  background:'#111', border:'1px solid #222',
                  borderRadius:'9px', width:'36px', height:'36px',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'#A0A0A0', cursor:'pointer',
                }}>
                  {menuOpen ? <FaTimes size={15}/> : <FaBars size={15}/>}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{
          position:'fixed', top:'56px', left:0, right:0, zIndex:999,
          background:'#0d0d0d', borderBottom:'1px solid #1a1a1a',
          padding:'8px 14px 16px',
        }}>
          {navLinks.map(({ path, label, icon }) => (
            <Link key={path} to={path} style={{
              textDecoration:'none',
              display:'flex', alignItems:'center', gap:'10px',
              padding:'14px 12px',
              borderRadius:'10px',
              background: isActive(path) ? 'rgba(255,107,0,.1)' : 'none',
              color: isActive(path) ? '#FF6B00' : '#A0A0A0',
              fontSize:'15px', fontWeight:600,
              borderBottom:'1px solid #1a1a1a',
            }}>
              {icon}{label}
              {isActive(path) && <span style={{ marginLeft:'auto', width:'6px', height:'6px', borderRadius:'50%', background:'#FF6B00' }}/>}
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;