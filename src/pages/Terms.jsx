import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'

export default function Terms() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Legal</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
            Terms of use
          </h1>
          <p className="mt-4 text-sm text-zinc-500">Last updated: April 2, 2026</p>
        </ScrollReveal>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-zinc-600">
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Agreement</h2>
              <p className="mt-3">
                By accessing vibeschale.com (or this deployment) and attending our events, you agree
                to these terms. If you disagree, please do not use the site or purchase tickets when
                offered.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Events &amp; conduct</h2>
              <p className="mt-3">
                Vibes Chale sessions prioritize consent, safety, and respect. We may refuse entry or
                remove anyone jeopardizing the wellbeing of the room. Recording policies vary by
                event and will be communicated at the door.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Tickets &amp; refunds</h2>
              <p className="mt-3">
                When ticketing is enabled, pricing and refund windows will be stated at checkout.
                Force majeure (venue closure, licensing changes) may require rescheduling; we will
                communicate options as early as possible.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Intellectual property</h2>
              <p className="mt-3">
                Branding, photography, and site content belong to Vibes Chale or credited partners.
                Do not reuse without written permission.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Disclaimer</h2>
              <p className="mt-3">
                The site is provided “as is.” To the extent permitted by law, we are not liable for
                indirect damages arising from use of the site or attendance at events beyond what
                is required by applicable consumer law.
              </p>
            </section>
          </ScrollReveal>
          <ScrollReveal>
            <section>
              <h2 className="text-lg font-extrabold text-zinc-900">Contact</h2>
              <p className="mt-3">
                Questions:{' '}
                <a href="mailto:mgmt@vibeschale.com" className="font-semibold text-violet-600 hover:underline">
                  mgmt@vibeschale.com
                </a>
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
