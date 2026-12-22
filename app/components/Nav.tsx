import Link from 'next/link'
import { contact } from '@/lib/site'

const linkStyle =
  'inline-flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-ink'

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="page flex h-16 items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-xl tracking-wide sm:text-2xl"
        >
          N’Famara Dabo
        </Link>
        <nav aria-label="Main" className="flex gap-4 text-sm font-medium sm:gap-8 sm:text-base">
          <Link href="/#work" className={linkStyle}>
            Work
          </Link>
          <Link href="/#experience" className={`${linkStyle} max-sm:hidden`}>
            Experience
          </Link>
          <a href={contact.resume} className={linkStyle}>
            Resume
          </a>
          <Link href="/#contact" className={linkStyle}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
