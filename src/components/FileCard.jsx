import { useState } from 'react'

function getTypeInfo(mime, name) {
  const ext = (name || '').split('.').pop().toLowerCase()
  if (mime.includes('pdf') || ext === 'pdf')                               return { label: 'PDF', color: '#c0392b', bg: '#fdf0ef', icon: '📄' }
  if (mime.includes('word') || ['doc','docx'].includes(ext))               return { label: 'DOC', color: '#2563eb', bg: '#eff4ff', icon: '📝' }
  if (mime.includes('spreadsheet') || ['xls','xlsx','csv'].includes(ext))  return { label: 'XLS', color: '#16a34a', bg: '#f0fdf4', icon: '📊' }
  if (mime.includes('presentation') || ['ppt','pptx'].includes(ext))       return { label: 'PPT', color: '#d97706', bg: '#fffbeb', icon: '📑' }
  if (mime.includes('image') || ['png','jpg','jpeg','gif','webp'].includes(ext)) return { label: 'IMG', color: '#7c3aed', bg: '#f5f3ff', icon: '🖼️' }
  if (mime.includes('video') || ['mp4','mov','mkv','avi'].includes(ext))    return { label: 'VID', color: '#db2777', bg: '#fdf2f8', icon: '🎬' }
  if (mime.includes('audio') || ['mp3','wav','flac'].includes(ext))         return { label: 'AUD', color: '#0891b2', bg: '#ecfeff', icon: '🎵' }
  if (['zip','rar','7z','tar','gz'].includes(ext))                          return { label: 'ZIP', color: '#b45309', bg: '#fffbeb', icon: '🗜️' }
  return { label: 'FILE', color: '#6b7280', bg: '#f3f4f6', icon: '📁' }
}

function fmtSize(bytes) {
  if (!bytes || bytes === '0') return '—'
  const b = parseInt(bytes)
  if (b < 1024)       return b + ' B'
  if (b < 1048576)    return (b / 1024).toFixed(1) + ' KB'
  if (b < 1073741824) return (b / 1048576).toFixed(1) + ' MB'
  return (b / 1073741824).toFixed(2) + ' GB'
}

function fmtDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function FileCard({ file, index }) {
  const [done, setDone] = useState(false)
  const [hovered, setHovered] = useState(false)
  const ti = getTypeInfo(file.mimeType, file.name)
  const dlUrl = `https://drive.google.com/uc?export=download&id=${file.id}`

  function handleDownload() {
    setDone(true)
    setTimeout(() => setDone(false), 2500)
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        border: '1px solid #ddd9d0',
        borderRadius: 14,
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        transition: 'box-shadow 0.2s, transform 0.2s',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.09)' : 'none',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        animation: `fadeUp 0.35s ease ${index * 0.05}s both`,
      }}
    >
      {/* Type icon */}
      <div style={{
        width: 48, height: 48, borderRadius: 10,
        background: ti.bg,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, gap: 1,
      }}>
        <span style={{ fontSize: 20 }}>{ti.icon}</span>
        <span style={{
          fontSize: 9, fontWeight: 700,
          color: ti.color,
          letterSpacing: '0.05em',
          fontFamily: 'Syne, sans-serif',
        }}>{ti.label}</span>
      </div>

      {/* File info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 14,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          marginBottom: 3,
        }} title={file.name}>{file.name}</div>
        <div style={{ fontSize: 12, color: '#8a8478', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span>{fmtSize(file.size)}</span>
          {file.modifiedTime && <span>{fmtDate(file.modifiedTime)}</span>}
        </div>
      </div>

      {/* Download button */}
      <a
        href={dlUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDownload}
        style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '9px 18px',
          background: done ? '#f0fdf4' : '#0d0d0d',
          color: done ? '#16a34a' : '#fff',
          border: done ? '1px solid #bbf7d0' : '1px solid #0d0d0d',
          borderRadius: 10,
          fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 600,
          textDecoration: 'none', flexShrink: 0,
          transition: 'all 0.2s', cursor: 'pointer',
        }}
      >
        {done ? (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Done
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download
          </>
        )}
      </a>
    </div>
  )
}
