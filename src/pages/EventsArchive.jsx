import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { archiveEvents } from '../data/events'

export default function EventsArchive() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Archive</p>
          <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h1 className="text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
              Full movement archive
            </h1>
            <Link
              to="/events"
              className="shrink-0 text-sm font-semibold text-violet-600 hover:underline"
            >
              ← Upcoming movements
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-600">
            Past rooms, cities, and frequencies. Tap a row for photos, lineups, and context.
          </p>
        </ScrollReveal>

        <ul className="mx-auto mt-14 max-w-6xl divide-y divide-zinc-200">
          {archiveEvents.map((p) => (
            <li key={p.id}>
              <Link
                to={`/events/${p.slug}`}
                className="flex flex-col gap-3 py-8 transition-colors hover:bg-zinc-50/80 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    {p.month} {p.year}
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-zinc-900">{p.title}</p>
                  <p className="mt-2 text-sm text-zinc-600">{p.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-violet-600">
                  {p.location}
                  <span aria-hidden>→</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
