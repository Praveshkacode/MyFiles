export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: 'relative' }}>
      <svg
        width="15" height="15" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#8a8478', pointerEvents: 'none' }}
      >
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input
        type="text"
        placeholder="Search files…"
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          fontFamily: 'DM Sans, sans-serif', fontSize: 14,
          padding: '11px 40px 11px 38px',
          background: '#fff', border: '1px solid #ddd9d0',
          borderRadius: 10, outline: 'none', color: '#0d0d0d',
          transition: 'border 0.15s'
        }}
        onFocus={e => e.target.style.borderColor = '#0d0d0d'}
        onBlur={e => e.target.style.borderColor = '#ddd9d0'}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#8a8478', fontSize: 20, lineHeight: 1, padding: 0
          }}
        >×</button>
      )}
    </div>
  )
}
