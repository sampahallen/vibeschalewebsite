import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { Button } from '../components/Button'
import { EventCard } from '../components/EventCard'
import { testimonials } from '../data/testimonials'
import { upcomingEvents } from '../data/events'

import img1 from "../assets/group3.jpg"
import img2 from "../assets/secondevent3.jpg"
import img3 from "../assets/secondevent4.jpg"
import img4 from "../assets/group1.jpg"
import img5 from "../assets/group2.jpg"

const galleryPreview = [
  {
    src: img1,
    className: 'md:col-span-1 md:row-span-2 min-h-[280px]',
  },
  {
    src: img2,
    className: 'min-h-[160px]',
  },
  {
    src: img3,
    className: 'min-h-[160px]',
  },
  {
    src: img4,
    className: 'min-h-[160px]',
  },
  {
    src: img5,
    className: 'min-h-[160px]',
  },
]

export default function Home() {
  const previewEvents = upcomingEvents.slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-zinc-50 to-white px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237c3aed' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">It's just Vibes, Chale</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl lg:text-6xl">
              THE SONIC  <span className="text-violet-600">CURATOR</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Vibes Chale redefines entertainment in our generation — pop-ups, community-first events, and some real good music. Step in. And just vibe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/join" variant="primary">
                Join the movement
              </Button>
              <Button to="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <ScrollReveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=900&q=80"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 w-[55%] overflow-hidden rounded-3xl border-4 border-white shadow-xl sm:right-0 sm:w-[48%]">
              <img
                src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80"
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-600">Our story</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Creating memories and experiences through sound.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-600">
            Vibes Chale started from a simple idea: bring people together through music, energy, and unforgettable experiences. What began as a passion for creating spaces where people could escape, connect, and enjoy great sound quickly grew into a movement that redefines how live music is experienced.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-100 pt-8">
              <div>
                <p className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">2</p>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Events</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">30+</p>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Attendees</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-zinc-900 sm:text-3xl">01</p>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Cities</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-zinc-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">Upcoming sessions</h2>
              <p className="mt-2 text-sm text-zinc-600">Limited capacity. RSVP to hold your spot.</p>
            </div>
            <Link
              to="/events"
              className="text-sm font-semibold uppercase tracking-wide text-violet-600 transition hover:text-violet-700"
            >
              View full calendar →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {previewEvents.map((ev) => (
              <EventCard key={ev.id} {...ev} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">The gallery</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              Stills from the floor — light, texture, and the people who make the night.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2 md:gap-4">
            {galleryPreview.map((g, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-3xl bg-zinc-100 shadow-sm ${g.className}`}
              >
                <img src={g.src} alt="" className="h-full w-full object-cover transition hover:scale-105" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/gallery" variant="secondary">
              Explore gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-violet-700 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">Hear from the crowd</h2>
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <ScrollReveal key={t.id}>
                <blockquote className="flex h-full flex-col rounded-3xl bg-violet-900/40 p-6 shadow-inner backdrop-blur-sm">
                  <span className="text-4xl font-serif leading-none text-white/40" aria-hidden>
                    “
                  </span>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/95">{t.quote}</p>
                  <footer className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-white/70">{t.role}</p>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-extrabold tracking-tighter text-zinc-900 sm:text-4xl">
              Ready to <span className="italic text-violet-600">vibe?</span>
            </h2>
            <p className="mt-4 text-zinc-600">
              Collaborators, selectors, and culture-builders — bring your craft. We’ll build the room.
            </p>
            <div className="mt-8 flex justify-center">
              <Button to="/join" variant="primary" className="!px-10 !py-4 text-base">
                Collaborate here
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
