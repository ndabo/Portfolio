const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL

/** Canonical origin. Vercel supplies the host at build time. */
export const siteUrl = host
  ? new URL(host.startsWith('http') ? host : `https://${host}`)
  : new URL('http://localhost:3000')

export const contact = {
  email: 'ndabo2004@gmail.com',
  github: 'https://github.com/ndabo',
  linkedin: 'https://www.linkedin.com/in/nfamara-dabo-810888289/',
  resume: '/resume.pdf',
} as const

export const description =
  "N'Famara Dabo studies Computer Science and Economics at Brown, plays Division I basketball, and builds machine learning and data systems."
