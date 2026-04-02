import { Link, useParams } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { Button } from '../components/Button'
import { getEventBySlug } from '../data/events'

export default function EventDetail() {
  const { slug } = useParams()
  const event = getEventBySlug(slug)

  if (!event) {
    return (
      <div className="px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold text-zinc-900">Event not found</h1>
        <p className="mt-2 text-zinc-600">This movement isn’t in our calendar.</p>
        <Button to="/events" variant="primary" className="mt-8">
          View events
        </Button>
      </div>
    )
  }

  const isPast = event.status === 'past'

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-violet-600">
            <Link to="/events" className="text-zinc-400 transition hover:text-violet-600">
              Events
            </Link>
            <span className="text-zinc-300" aria-hidden>
              /
            </span>
            <span>{isPast ? 'Archive' : 'Upcoming'}</span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
            {event.title}
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-600 leading-relaxed">{event.description}</p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-10 overflow-hidden rounded-4xl shadow-lg">
            <img src={event.image} alt="" className="aspect-21/9 w-full object-cover sm:aspect-2/1" />
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-zinc-400">Details</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-zinc-900">When</dt>
                  <dd className="mt-1 text-zinc-600">{event.dateReadable}</dd>
                  {event.time && <dd className="text-zinc-600">{event.time}</dd>}
                </div>
                <div>
                  <dt className="font-semibold text-zinc-900">Where</dt>
                  <dd className="mt-1 text-zinc-600">{event.location}</dd>
                  {event.venueDetail && (
                    <dd className="text-zinc-500">{event.venueDetail}</dd>
                  )}
                </div>
                {(event.genre || event.category) && (
                  <div className="flex flex-wrap gap-2">
                    {event.category && (
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-violet-800">
                        {event.category}
                      </span>
                    )}
                    {event.genre && (
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                        {event.genre}
                      </span>
                    )}
                  </div>
                )}
              </dl>
            </ScrollReveal>

            {event.longDescription?.length > 0 && (
              <ScrollReveal>
                <div className="mt-10 space-y-4 text-sm leading-relaxed text-zinc-600">
                  {event.longDescription.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </ScrollReveal>
            )}
          </div>

          <aside className="lg:col-span-5">
            <ScrollReveal>
              <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-6 sm:p-8">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-zinc-400">
                  Lineup &amp; moments
                </h2>
                <ul className="mt-4 space-y-2">
                  {event.lineup?.map((name) => (
                    <li key={name} className="flex items-center gap-2 text-sm font-medium text-zinc-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden />
                      {name}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3">
                  {!isPast ? (
                    <>
                      <Button to="/contact" variant="primary" className="w-full justify-center">
                        RSVP now
                      </Button>
                      <Button to="/contact" variant="secondary" className="w-full justify-center">
                        Guest list / accessibility
                      </Button>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-zinc-600">
                        This session has ended. Reach out for press assets or click the link below to watch full session.
                      </p>
                      <a href="" className='text-sm underline text-slate-700 hover:text-purple-600'>Full Video Here</a>
                      <Button to="/contact" variant="secondary" className="w-full justify-center">
                        Contact team
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>

        <p className="mt-16 text-center">
          <Link to={isPast ? '/events/archive' : '/events'} className="text-sm font-semibold text-violet-600 hover:underline">
            ← {isPast ? 'Back to archive' : 'All upcoming movements'}
          </Link>
        </p>
      </div>
    </div>
  )
}
