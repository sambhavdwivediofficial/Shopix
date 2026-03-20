import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({ value, onChange }) => {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <FaSearch
        size={15}
        style={{
          position: 'absolute',
          left: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#555',
          pointerEvents: 'none',
        }}
      />
      <input
        type="text"
        placeholder="Search products, brands..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 42px 12px 42px',
          background: '#181818',
          border: '1px solid #2a2a2a',
          borderRadius: '10px',
          color: '#fff',
          fontSize: '14px',
          fontFamily: "'Outfit', sans-serif",
          transition: 'border-color 0.2s ease',
        }}
        onFocus={e => e.target.style.borderColor = '#FF6B00'}
        onBlur={e => e.target.style.borderColor = '#2a2a2a'}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: '#555',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#FF6B00'}
          onMouseLeave={e => e.currentTarget.style.color = '#555'}
        >
          <FaTimes size={13} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;