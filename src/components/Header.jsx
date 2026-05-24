export default function Header({ count, loading, lastSync, onRefresh }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
      <div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: '#d4521a', color: '#fff',
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: 11, letterSpacing: '0.1em',
          padding: '4px 10px', borderRadius: 6, marginBottom: 12
        }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
          GOOGLE DRIVE
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,5vw,40px)', lineHeight: 1.1, marginBottom: 6 }}>
          My Files
        </h1>
        <p style={{ fontSize: 14, color: '#8a8478' }}>
          {loading
            ? 'Fetching files…'
            : `${count} file${count !== 1 ? 's' : ''} available${lastSync ? ' · ' + lastSync.toLocaleTimeString() : ''}`}
        </p>
      </div>

      <button
        onClick={onRefresh}
        disabled={loading}
        style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '10px 16px',
          background: '#edeae2', border: '1px solid #ddd9d0',
          borderRadius: 10,
          fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 600,
          color: loading ? '#8a8478' : '#0d0d0d',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.15s', opacity: loading ? 0.6 : 1
        }}
      >
        <svg
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          style={{ animation: loading ? 'spin 0.8s linear infinite' : 'none' }}
        >
          <polyline points="23 4 23 10 17 10"/>
          <path d="M20.49 15a9 9 0 1 1-.34-5.36"/>
        </svg>
        Refresh
      </button>
    </div>
  )
}
