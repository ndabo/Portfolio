import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa6'
import { projects } from '@/lib/projects'
import ProjectVisual from './ProjectVisual'

export default function Work() {
  return (
    <section id="work" className="page py-20 lg:py-28">
      <h2 className="heading">Selected work</h2>
      <div className="mt-12 grid gap-16 lg:mt-16 lg:gap-24">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className={index % 2 ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-5'}>
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors duration-200 hover:text-crimson-text"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted">{project.context}</p>
              <p className="mt-4 text-lg leading-relaxed">{project.summary}</p>
              <p className="mt-4 text-muted">{project.tech.slice(0, 4).join(', ')}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="text-link mt-6"
                aria-label={`Read the case study: ${project.title}`}
              >
                Read the case study
                <FaArrowRight aria-hidden="true" size={13} />
              </Link>
            </div>
            <div
              className={`rounded-lg bg-surface lg:col-span-7 ${
                project.visual === 'photo' ? 'p-0' : 'p-6 sm:p-8 lg:p-10'
              } ${index % 2 ? 'lg:order-1' : ''}`}
            >
              <ProjectVisual visual={project.visual} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
