import { Link } from 'react-router-dom'

const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/vibes.chale' },
  { label: 'SoundCloud', href: 'https://soundcloud.com/vibes-chale' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@vibeschale_' },
  { label: 'YouTube', href: 'https://www.youtube.com/@VibesChale' },
]

const legal = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
]

export function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <p className="text-lg font-extrabold tracking-tight text-zinc-900">VIBES CHALE</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-violet-600"
            >
              {s.label}
            </a>
          ))}
          {legal.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-violet-600"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Vibes Chale Movement. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
