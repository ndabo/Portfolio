import { getProject, projects } from '@/lib/projects'
import { socialImage, socialSize } from '@/lib/social-image'

export const alt = 'Project case study by N’Famara Dabo'
export const size = socialSize
export const contentType = 'image/png'
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)
  return socialImage(project?.title ?? 'Project', 'A case study by N’Famara Dabo')
}
