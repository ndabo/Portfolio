import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="page py-28">
      <h1 className="heading">This page doesn’t exist</h1>
      <p className="mt-5 text-lg text-muted">The link may be old. My projects are on the homepage.</p>
      <Link href="/#work" className="button-primary mt-8">
        See my work
      </Link>
    </div>
  )
}
