import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <span className="section-eyebrow mb-4">404</span>
      <h1 className="font-display text-6xl text-white mb-6">Frame Not Found</h1>
      <p className="text-white/50 mb-8 max-w-sm">The piece you're looking for isn't hanging in this gallery.</p>
      <Link
        to="/"
        className="font-mono-alt text-xs tracking-[0.2em] uppercase border border-gold/50 text-gold px-6 py-3 rounded-full hover:bg-gold hover:text-void-950 transition-colors"
      >
        Return to Gallery
      </Link>
    </div>
  )
}
