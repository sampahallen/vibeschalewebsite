import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryCategories, galleryItems } from '../data/gallery'

export function GalleryGrid({ showFilters = true }) {
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    if (active === 'all') return galleryItems
    return galleryItems.filter((item) => item.category === active)
  }, [active])

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {galleryCategories.map((cat) => {
            const isOn = active === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-all ${
                  isOn
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      )}

      <motion.div layout className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:auto-rows-[180px]">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className={`group relative overflow-hidden rounded-3xl bg-zinc-100 ${item.span ?? ''}`}
            >
              {item.type === 'image' && (
                <>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full min-h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-105 md:min-h-0"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </>
              )}
              {item.type === 'video' && (
                <video
                  className="h-full min-h-[200px] w-full object-cover md:min-h-[220px]"
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
                  controls
                  aria-label={item.alt}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {showFilters && (
        <div className="mt-12 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            Archive Vol. 01 (2026)
          </p>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition-all hover:border-violet-300 hover:text-violet-700"
          >
            Load more entries
            <span aria-hidden>⌄</span>
          </button>
        </div>
      )}
    </div>
  )
}
