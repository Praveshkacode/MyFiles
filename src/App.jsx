import { useState, useEffect } from 'react'
import FileCard from './components/FileCard'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import SkeletonCard from './components/SkeletonCard'

const FOLDER_ID = import.meta.env.VITE_FOLDER_ID
const API_KEY   = import.meta.env.VITE_API_KEY

export default function App() {
  const [files, setFiles]     = useState([])
  const [search, setSearch]   = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [lastSync, setLastSync] = useState(null)

  async function loadFiles() {
    setLoading(true)
    setError('')
    try {
      const q      = encodeURIComponent(`'${FOLDER_ID}' in parents and trashed = false`)
      const fields  = 'files(id,name,mimeType,size,modifiedTime)'
      const url     = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=100&orderBy=name&key=${API_KEY}`
      const res     = await fetch(url)
      const data    = await res.json()
      if (data.error) throw new Error(data.error.message)
      setFiles(data.files || [])
      setLastSync(new Date())
    } catch (e) {
      setError(e.message || 'Failed to load files')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadFiles() }, [])

  const filtered = files.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ maxWidth: 780, margin: '0 auto', padding: '2.5rem 1.25rem 4rem' }}>
      <Header
        count={files.length}
        loading={loading}
        lastSync={lastSync}
        onRefresh={loadFiles}
      />

      <div style={{ height: 1, background: '#ddd9d0', margin: '20px 0' }} />

      <SearchBar value={search} onChange={setSearch} />

      {error && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: 10, padding: '12px 16px',
          fontSize: 13, color: '#dc2626', marginTop: 16
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} delay={i * 0.1} />)
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{search ? '🔍' : '📂'}</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 6 }}>
              {search ? 'No files match' : 'Folder is empty'}
            </h3>
            <p style={{ fontSize: 14, color: '#8a8478' }}>
              {search ? `Try a different search term` : 'Upload files to your Drive folder and hit Refresh'}
            </p>
          </div>
        ) : (
          filtered.map((file, i) => <FileCard key={file.id} file={file} index={i} />)
        )}
      </div>

      {!loading && filtered.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: 28, fontSize: 12, color: '#8a8478' }}>
          Showing {filtered.length} of {files.length} file{files.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}
