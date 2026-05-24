export default function SkeletonCard({ delay = 0 }) {
  return (
    <div style={{
      height: 80, borderRadius: 14,
      background: '#edeae2',
      animation: `pulse 1.2s ease ${delay}s infinite`
    }} />
  )
}
