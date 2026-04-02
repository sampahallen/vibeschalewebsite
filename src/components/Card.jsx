export function Card({ children, className = '', padding = 'p-6' }) {
  return (
    <div
      className={`rounded-3xl border border-zinc-100 bg-white shadow-sm ${padding} ${className}`}
    >
      {children}
    </div>
  )
}
