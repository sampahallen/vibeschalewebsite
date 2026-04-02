import { ScrollReveal } from '../components/ScrollReveal'
import { Card } from '../components/Card'

import rave from "../assets/rave.jpg"

const values = [
  {
    title: 'Community',
    body: 'The space is a shared language. We protect it with care, consent, and inclusion.',
    highlight: false,
  },
  {
    title: 'Expression',
    body: 'Sound, style, and story — we make space for voices that commercial clubs overlook.',
    highlight: false,
  },
  {
    title: 'Opportunity',
    body: 'Youth creatives deserve stages, mentorship, and paid pathways — not just exposure.',
    highlight: false,
  },
]

export default function About() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Manifesto // 01</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
            More than <span className="text-violet-600">sound.</span> A movement.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Vibes Chale exists to curate moments where underground culture stays loud, and
            alive — from Ghana to the Global stage.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-[2rem] shadow-lg">
                <img
                  src={rave}
                  alt=""
                  className="aspect-[16/10] w-full object-cover"
                />
                {/* <p className="absolute bottom-4 left-4 rounded-full bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                  Open work · Safe space · Real title
                </p> */}
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal>
            <Card className="bg-zinc-50">
              <p className="text-sm font-bold uppercase tracking-wide text-violet-600">Since day one</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              From it's creation, we set out to turn pop-ups, warehouses, and rooftops into temporary homes for unforgettable moments and culture.
              </p>
            </Card>
          </ScrollReveal>
        </div>

        <section className="mt-20">
          <ScrollReveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">Our story</h2>
            <div className="mt-6 max-w-3xl space-y-4 text-zinc-600 leading-relaxed">
              <p>
              Vibes Chale is a creative community event platform that uses music, culture, and shared experiences to bring young people together. Through DJ sets, camp trips, and youth-centered gatherings, we are set to create safe spaces for connection, talent discovery, and social engagement. Our work is driven by the need to build community, inspire creativity, and give young people a platform to express themselves, network, and grow. Beyond entertainment, we are also set to provide DJ training for interested individuals, alongside opportunities in photography, videography, and other creative skills. Our approach blends culture, wellness, collaboration, and intentional programming to create lasting impact and support emerging creatives in Ghana.
              </p>
              <p>
                Today, Vibes Chale is a collective — still independent, still mobile — building
                bridges between scenes and mentoring the next generation of creatives.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 sm:max-w-lg">
              <div>
                <p className="text-3xl font-extrabold text-zinc-900">1st</p>
                <p className="text-sm font-medium text-zinc-500">Year active</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-zinc-900">30+</p>
                <p className="text-sm font-medium text-zinc-500">Community</p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="mt-24">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Our pillar values</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900">Core frequency</h2>
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {values.map((v) => (
              <ScrollReveal key={v.title}>
                <Card
                  className="hover:shadow-lg transform transition-all duration-500 hover:scale-105"
                >
                  <h3 className="text-lg font-extrabold">{v.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${v.highlight ? 'text-white/90' : 'text-zinc-600'}`}>
                    {v.body}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-zinc-100 bg-white p-6 shadow-sm sm:p-10 lg:grid lg:grid-cols-2 lg:gap-10 lg:p-12">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&q=80"
              alt=""
              className="h-full min-h-[220px] w-full object-cover"
            />
          </div>
          <div className="mt-8 lg:mt-0">
            <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900">Why we started</h3>
            <p className="mt-4 text-zinc-600 leading-relaxed">
            We started Vibes Chale to give young people in Ghana the space to explore their creativity, showcase talent, and connect with like-minded peers. Noticing a lack of platforms for emerging DJs, photographers, and creatives, we wanted to build an inclusive community that empowers, trains, and inspires growth—while turning every event into a celebration of music, culture, and pure fun. From pop-up DJ sets to rooftop parties and immersive experiences, we make sure creativity and entertainment go hand in hand.
            </p>
          </div>
        </section>

        <section className="mt-20 rounded-[2rem] bg-zinc-900 px-6 py-14 text-white sm:px-10">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Mission: curate the <span className="text-violet-300">unheard</span> and amplify the{' '}
                <span className="text-violet-300">authentic.</span>
              </h2>
              <p className="mt-6 text-zinc-300 leading-relaxed">
                Vision: To become Ghana’s leading youth-driven creative and cultural movement, expanding access to inclusive spaces, mentorship, and collaborative experiences that nurture talent, foster community, and amplify youth voices across multiple communities.
              </p>
            </div>
            <Card className="border-white/10 bg-zinc-800/80 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">Vision 2030</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-200">
              Vibes Chale will be a leading youth-driven creative movement, creating opportunities and spaces for young DJs, photographers, and creatives to grow and shine
              </p>
            </Card>
          </div>
        </section>

        <section className="mt-24">
          <ScrollReveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">Impact & influence</h2>
            <p className="mt-4 max-w-2xl text-zinc-600">
              We create inclusive spaces for young Ghanaian creatives to connect, grow, and showcase their talents, building confidence, networks, and opportunities for personal and professional growth.
            </p>
          </ScrollReveal>
          {/* <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <ScrollReveal>
              <div className="overflow-hidden rounded-3xl bg-zinc-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt=""
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-extrabold">Creative incubators</h3>
                  <p className="mt-2 text-sm text-zinc-600">
                    Mentoring 200+ producers and selectors through labs, feedback sessions, and
                    showcase slots.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="overflow-hidden rounded-3xl bg-zinc-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80"
                  alt=""
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-extrabold">Youth outreach</h3>
                  <p className="mt-2 text-sm text-zinc-600">
                    Partnering with local orgs to host sober listening rooms, DJ basics, and creative
                    career talks.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div> */}
        </section>
      </div>
    </div>
  )
}
