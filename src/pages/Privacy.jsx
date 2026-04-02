import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'

export default function Privacy() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Legal</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
            Privacy policy
          </h1>
          <p className="mt-4 text-sm text-zinc-500">Last updated: April 2, 2026</p>
        </ScrollReveal>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-zinc-600">
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Who we are</h2>
              <p className="mt-3">
                Vibes Chale (“we”, “us”) operates pop-up events and a digital presence for our
                community. This policy explains how we handle personal data when you use our website
                or contact us.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Data we collect</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-zinc-800">Contact &amp; RSVP:</strong> name, email, and
                  message content you submit through forms.
                </li>
                <li>
                  <strong className="text-zinc-800">Technical:</strong> basic device/browser data
                  typical of static sites (e.g. via hosting or analytics if you add them later).
                </li>
              </ul>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">How we use data</h2>
              <p className="mt-3">
                We use submissions to respond to inquiries, coordinate collaborations, and improve
                our events. We do not sell personal data. Third-party processors (such as email
                delivery services you configure) should be listed in your production privacy addendum.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Retention &amp; security</h2>
              <p className="mt-3">
                We keep messages only as long as needed to fulfill the request or meet legal
                obligations. Reasonable safeguards apply; no method of transmission is 100% secure.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Your rights</h2>
              <p className="mt-3">
                Depending on your region, you may request access, correction, deletion, or
                restriction of processing. Contact us at{' '}
                <a href="mailto:vibeschale@gmail.com" className="font-semibold text-violet-600 hover:underline">
                  vibeschale@gmail.com
                </a>
                .
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Changes</h2>
              <p className="mt-3">
                We may update this page periodically. Material changes will be reflected in the “last
                updated” date above.
              </p>
            </section>
          </ScrollReveal>
        </div>

        <p className="mt-14 text-center text-sm text-zinc-500">
          <Link to="/" className="font-semibold text-violet-600 hover:underline">
            ← Back home
          </Link>
        </p>
      </div>
    </div>
  )
}
