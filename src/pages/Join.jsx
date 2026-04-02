import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { Button } from '../components/Button'
import { ApplicationForm } from '../components/ApplicationForm'
import { joinRoles } from '../data/joinRoles'

import dj1 from "../assets/dj2.jpg"
import group1 from "../assets/group1.jpg"

export default function Join() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash !== '#apply') return
    const el = document.getElementById('apply')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.pathname, location.hash])

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-50/80 via-white to-white px-6 py-12 sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-fuchsia-200/40 blur-3xl" />
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Community engagement</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
              Join the <span className="italic text-violet-600">movement</span>
            </h1>
            <p className="mt-6 max-w-2xl text-zinc-600 leading-relaxed">
              Vibes Chale is built by DJs, lens artists, crew, and collaborators who believe entertainment can be a home for culture — not just commerce.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#apply" variant="primary">
                View opportunities
              </Button>
              <Button to="/about" variant="secondary">
                Our manifesto
              </Button>
            </div>
          </ScrollReveal>
        </section>

        <section className="mt-16">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            {joinRoles.map((role) => {
              if (role.accent === 'large') {
                return (
                  <ScrollReveal
                    key={role.id}
                    className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white lg:col-span-7 min-h-[320px]"
                  >
                    <img
                      src={dj1}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <span className="absolute right-6 top-6 text-7xl font-extrabold text-white/50">
                      {role.number}
                    </span>
                    <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
                      <h2 className="text-2xl font-extrabold">{role.title}</h2>
                      <p className="mt-3 max-w-lg text-sm text-white/85">{role.description}</p>
                      <div className="mt-6">
                        <Button variant="primary" to="https://files.fm/u/5g9pmj9se8?ak=c65aa">
                          {role.cta}
                        </Button>
                      </div>
                    </div>
                  </ScrollReveal>
                )
              }
              if (role.accent === 'small') {
                return (
                  <ScrollReveal key={role.id} className="rounded-3xl border border-zinc-100 bg-zinc-50 p-6 lg:col-span-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                      ◎
                    </div>
                    <h2 className="mt-4 text-xl font-extrabold text-zinc-900">{role.title}</h2>
                    <p className="mt-2 text-sm text-zinc-600">{role.description}</p>
                    <Button variant="secondary" className="mt-6" href="#apply">
                      {role.cta}
                    </Button>
                  </ScrollReveal>
                )
              }
              if (role.accent === 'list') {
                return (
                  <ScrollReveal key={role.id} className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm lg:col-span-5">
                    <h2 className="text-xl font-extrabold text-zinc-900">{role.title}</h2>
                    <ul className="mt-4 space-y-2">
                      {role.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-zinc-600">
                          <span className="mt-1 text-violet-600">✓</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#apply"
                      className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:gap-2 transition-all"
                    >
                      {role.cta} →
                    </a>
                  </ScrollReveal>
                )
              }
              if (role.accent === 'partner') {
                return (
                  <ScrollReveal
                    key={role.id}
                    className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-200 bg-white p-8 text-center lg:col-span-7"
                  >
                    <h2 className="text-xl font-extrabold text-zinc-900">{role.title}</h2>
                    <p className="mt-3 max-w-md text-sm text-zinc-600">{role.description}</p>
                    <Button variant="dark" className="mt-6" to="/contact">
                      {role.cta}
                    </Button>
                  </ScrollReveal>
                )
              }
              return null
            })}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] bg-zinc-100 px-6 py-12 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                We grow <span className="text-violet-600">together.</span>
              </h2>
              <p className="mt-4 text-zinc-600 leading-relaxed">
                Every session is a chance to widen the circle — new faces, new cities, new stories on
                the dancefloor.
              </p>
              <div className="mt-8 flex flex-wrap gap-8">
                <div>
                  <p className="text-2xl font-extrabold text-violet-600">30+</p>
                  <p className="text-sm font-medium text-zinc-600">Community members</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-violet-600">10+</p>
                  <p className="text-sm font-medium text-zinc-600">Annual events</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal className="relative">
              <div className="overflow-hidden rounded-3xl shadow-lg">
                <img
                  src={group1}
                  alt=""
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:left-auto sm:right-6 sm:w-64">
                <p className="text-[10px] font-bold uppercase tracking-wide text-zinc-400">Next vibe session</p>
                <p className="mt-1 text-sm font-extrabold text-zinc-900">May 30, 2026</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="apply" className="mt-20 scroll-mt-28">
          <ApplicationForm />
        </section>
      </div>
    </div>
  )
}
