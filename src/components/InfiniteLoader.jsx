// InfiniteLoader.jsx — advanced buffering loader
const InfiniteLoader = ({ done = false }) => {
  if (done) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: '10px', padding: '40px 0 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(90deg, transparent, #2a2a2a)' }} />
          <span style={{ color: '#333', fontSize: '12px', fontWeight: 600, letterSpacing: '1px' }}>ALL CAUGHT UP</span>
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(90deg, #2a2a2a, transparent)' }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: '16px', padding: '40px 0',
    }}>
      {/* Animated bars loader */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '32px' }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            style={{
              width: '4px',
              borderRadius: '2px',
              background: '#FF6B00',
              animation: `barPulse 1s ease-in-out infinite`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
      <span style={{ color: '#555', fontSize: '12px', fontWeight: 600, letterSpacing: '1.5px' }}>
        LOADING MORE
      </span>
      <style>{`
        @keyframes barPulse {
          0%, 100% { height: 8px; opacity: 0.3; }
          50% { height: 32px; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default InfiniteLoader;