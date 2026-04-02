import { ScrollReveal } from '../components/ScrollReveal'
import { GalleryGrid } from '../components/GalleryGrid'

export default function Gallery() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-violet-600" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Sonic archive</p>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tighter text-zinc-900 sm:text-5xl">
            Capturing the <span className="italic text-violet-600">movement</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Film, flash, and fog — a living archive of the nights that keep the culture moving
            forward.
          </p>
        </ScrollReveal>

        <div className="mt-14">
          <GalleryGrid showFilters />
        </div>
      </div>
    </div>
  )
}
