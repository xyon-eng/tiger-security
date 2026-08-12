import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-center px-5 py-32 md:px-10">
      <p className="label">404</p>
      <h1 className="mt-3 font-display text-6xl tracking-wide md:text-8xl">No post here.</h1>
      <p className="mt-5 max-w-md text-paper/70">That URL is not on the route sheet.</p>
      <Link
        to="/"
        className="mt-8 inline-flex w-fit bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink"
      >
        Back to base
      </Link>
    </div>
  )
}
