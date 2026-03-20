import Navbar from './Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBolt } from 'react-icons/fa';

const Layout = ({ children }) => {
  const currentYear = new Date().getFullYear();

  return (
    <div style={{ minHeight: '100vh', background: '#000000' }}>
      <Navbar />
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px' }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1a1a1a',
        padding: '40px 24px',
        marginTop: '80px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <div style={{ background: '#FF6B00', width: '26px', height: '26px', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FaBolt color="#fff" size={12} />
            </div>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', letterSpacing: '3px', color: '#fff' }}>
              SHOPIX
            </span>
          </div>

          {/* Copyright */}
          <p style={{ color: '#555', fontSize: '13px', marginBottom: '6px' }}>
            © {currentYear} Shopix. Premium Shopping Experience.
          </p>

          {/* Made by */}
          <p style={{ color: '#444', fontSize: '12px' }}>
            Made by {' '}
            <a
              href="https://sambhavdwivedi.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#FF6B00',
                textDecoration: 'none',
                fontWeight: 600,
                borderBottom: '1px solid rgba(255,107,0,0.3)',
                paddingBottom: '1px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#FF9500';
                e.currentTarget.style.borderBottomColor = '#FF9500';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#FF6B00';
                e.currentTarget.style.borderBottomColor = 'rgba(255,107,0,0.3)';
              }}
            >
               Sambhav Dwivedi
            </a>
          </p>

        </div>
      </footer>

      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default Layout;