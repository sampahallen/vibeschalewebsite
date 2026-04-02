import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tighter text-zinc-900 sm:text-4xl">
        This frequency went quiet
      </h1>
      <p className="mt-4 max-w-md text-zinc-600">
        The page you’re looking for isn’t here. Head back to the dancefloor.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="primary">
          Home
        </Button>
        <Button to="/events" variant="secondary">
          Events
        </Button>
      </div>
      <p className="mt-10 text-sm text-zinc-500">
        Or try{' '}
        <Link to="/contact" className="font-semibold text-violet-600 hover:underline">
          contact
        </Link>
        .
      </p>
    </div>
  )
}
