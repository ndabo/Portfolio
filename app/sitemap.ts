import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...projects.map(({ slug }) => `/projects/${slug}`)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }))
}
