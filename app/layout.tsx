import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, IBM_Plex_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import Contact from './components/Contact'
import Nav from './components/Nav'
import { contact, description, siteUrl } from '@/lib/site'
import './globals.css'

const display = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-display' })
const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'N’Famara Dabo, machine learning and data engineer',
    template: '%s | N’Famara Dabo',
  },
  description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: 'N’Famara Dabo', url: './' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#0d0c0d' }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'N’Famara Dabo',
  url: siteUrl.href,
  description,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Brown University' },
  sameAs: [contact.github, contact.linkedin],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only z-30 rounded bg-ink px-4 py-3 font-semibold text-ground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Contact />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  )
}
