import { ScrollReveal } from '../components/ScrollReveal'
import { ContactForm } from '../components/ContactForm'
import { Card } from '../components/Card'

const socialPills = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@vibeschale_' },
  { label: 'Instagram', href: 'https://www.instagram.com/vibes.chale' },
  { label: 'YouTube', href: 'https://www.youtube.com/@VibesChale' },
]

export default function Contact() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h1 className="text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl lg:text-6xl">
            Get in{' '}
            <span className="italic text-violet-600">touch</span>
          </h1>
          <p className="mt-6 max-w-2xl text-zinc-600 leading-relaxed">
            Booking, collaboration, or high-energy feedback — our sonic frequency is always open.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <Card className="shadow-md">
                <ContactForm />
              </Card>
            </ScrollReveal>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <ScrollReveal>
              <div className="overflow-hidden rounded-3xl shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80"
                  alt=""
                  className="aspect-square w-full object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <Card className="bg-zinc-50">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-zinc-900">Direct wave</h2>
                <a
                  href="mailto:mgmt@vibeschale.com"
                  className="mt-2 block text-lg font-semibold text-violet-600 hover:underline"
                >
                  vibeschale@gmail.com
                </a>
              </Card>
            </ScrollReveal>
            <ScrollReveal>
              <Card className="bg-zinc-50">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-zinc-900">Follow the movement</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {socialPills.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:border-violet-300"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </Card>
            </ScrollReveal>
            <ScrollReveal>
              <div className="border-l-4 border-violet-600 pl-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Based In</p>
                <p className="mt-1 text-sm font-extrabold uppercase tracking-wide text-zinc-900">
                  Ghana
                </p>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </div>
  )
}
