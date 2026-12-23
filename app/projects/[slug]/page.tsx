import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FaArrowLeft, FaArrowRight, FaGithub } from 'react-icons/fa6'
import PeakChart from '@/app/components/PeakChart'
import ProjectVisual from '@/app/components/ProjectVisual'
import { getProject, projects } from '@/lib/projects'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project ? { title: project.title, description: project.summary } : {}
}

export default async function ProjectPage({ params }: PageProps) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <article>
      <header className="page pt-10 lg:pt-14">
        <Link href="/#work" className="text-link min-h-11">
          <FaArrowLeft aria-hidden="true" size={13} /> All work
        </Link>
        <h1 className="mt-6 max-w-[18ch] font-display text-6xl uppercase leading-[0.92] sm:text-7xl lg:text-8xl">
          {project.title}
        </h1>
        <p className="mt-5 text-muted">{project.context}</p>
        <p className="mt-4 max-w-prose text-xl leading-relaxed">{project.summary}</p>
        {project.repo && (
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.repo} className="button-quiet">
              <FaGithub aria-hidden="true" /> View the code
            </a>
            {project.report && (
              <a href={project.report} className="button-quiet">
                Read the full report
              </a>
            )}
          </div>
        )}
        <dl className="mt-12 grid gap-6 border-y border-line py-8 sm:grid-cols-3">
          {project.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">{fact.label}</dt>
              <dd className="text-2xl font-semibold tabular-nums lg:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">{project.source}</p>
      </header>

      <div className="page mt-14">
        {project.visual === 'pjm' ? (
          <PeakChart />
        ) : (
          <div
            className={`max-w-3xl ${project.visual === 'photo' ? '' : 'rounded-lg bg-surface p-6 sm:p-10'}`}
          >
            <ProjectVisual visual={project.visual} />
          </div>
        )}
      </div>

      <div className="page mt-16 grid gap-12 pb-20">
        {project.sections.map((section) => (
          <section key={section.heading} className="grid gap-4 lg:grid-cols-[20rem_1fr] lg:gap-12">
            <h2 className="text-2xl font-semibold leading-tight">{section.heading}</h2>
            <div className="grid max-w-prose gap-4 text-lg leading-relaxed">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="grid gap-4 lg:grid-cols-[20rem_1fr] lg:gap-12">
          <h2 className="text-2xl font-semibold leading-tight">What to keep in mind</h2>
          <ul className="grid max-w-prose list-disc gap-3 pl-5 text-lg leading-relaxed marker:text-crimson-text">
            {project.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
        <section className="grid gap-4 lg:grid-cols-[20rem_1fr] lg:gap-12">
          <h2 className="text-2xl font-semibold leading-tight">Built with</h2>
          <p className="max-w-prose text-lg text-muted">{project.tech.join(', ')}</p>
        </section>
      </div>

      <nav aria-label="Next project" className="border-y border-line">
        <Link
          href={`/projects/${next.slug}`}
          className="page flex items-center justify-between gap-6 py-10 transition-colors duration-200 hover:text-crimson-text"
        >
          <span>
            <span className="block text-muted">Next project</span>
            <span className="mt-1 block text-2xl font-semibold">{next.title}</span>
          </span>
          <FaArrowRight aria-hidden="true" size={20} className="shrink-0" />
        </Link>
      </nav>
    </article>
  )
}
