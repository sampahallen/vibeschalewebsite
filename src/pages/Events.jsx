import { ScrollReveal } from '../components/ScrollReveal'
import { EventCard } from '../components/EventCard'
import { upcomingEvents, pastEvents } from '../data/events'
import { Link } from 'react-router-dom'

export default function Events() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">The sonic curator</p>
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl lg:text-6xl">
              Upcoming <span className="italic text-violet-600">movements</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 lg:text-right">
              Pop-ups built for immersion — precise sound, honest crowds, and areas that breathe
              with the music.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {upcomingEvents.map((ev) => (
            <EventCard key={ev.id} {...ev} />
          ))}
        </div>

        <section className="mt-24 rounded-t-[2.5rem] bg-zinc-100 px-4 py-14 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">Previous movements</h2>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Archive 2026</p>
          </div>
          <ul className="mx-auto mt-10 max-w-6xl divide-y divide-zinc-200">
            {pastEvents.map((p) => (
              <li key={p.id}>
                <Link
                  to={p.slug ? `/events/${p.slug}` : '/events/archive'}
                  className="flex flex-col gap-2 py-6 transition-colors hover:bg-zinc-100/50 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:px-4"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                      {p.month} {p.year}
                    </p>
                    <p className="text-lg font-extrabold text-zinc-900">{p.title}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-500">
                    {p.location}
                    <span aria-hidden className="text-violet-600">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 max-w-6xl text-center">
            <Link to="/events/archive" className="text-sm font-semibold text-violet-600 underline-offset-4 hover:underline">
              View full archive
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
