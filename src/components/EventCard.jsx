import { motion } from 'framer-motion'
import { Button } from './Button'

export function EventCard({
  slug,
  title,
  dateLabel,
  location,
  description,
  image,
  category,
  genre,
  badge,
  featured,
}) {
  return (
    <motion.article
      layout
      className={`group flex flex-col overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-sm transition-shadow hover:shadow-lg ${
        featured ? 'ring-2 ring-violet-500/30' : ''
      }`}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-zinc-800 shadow-sm">
            {badge}
          </span>
        )}
        {featured && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
            <div className="flex items-center gap-2 rounded-2xl bg-black/40 px-3 py-2 backdrop-blur-sm">
              <span className="h-8 w-8 shrink-0 rounded-full bg-violet-500" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-medium text-white/90">Now rotating</p>
                <p className="truncate text-xs font-bold text-white">{title}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {category && (
            <span className="rounded-full bg-violet-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              {category}
            </span>
          )}
          {dateLabel && (
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-zinc-600">
              {dateLabel}
            </span>
          )}
          {genre && (
            <span className="ml-auto rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500">
              {genre}
            </span>
          )}
        </div>
        <h3 className="text-lg font-extrabold tracking-tight text-zinc-900 sm:text-xl">{title}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
          <span aria-hidden>📍</span> {location}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">{description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Button
            to={slug ? `/events/${slug}` : '/events'}
            variant="ghost"
            className="!px-0 !text-xs uppercase tracking-wide"
          >
            See details
          </Button>
          <Button
            to="/contact"
            variant={featured ? 'primary' : 'dark'}
            className="!py-2 !text-xs uppercase tracking-wide"
          >
            RSVP
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
