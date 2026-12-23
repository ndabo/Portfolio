import { smallProjects } from '@/lib/projects'

export default function MoreProjects() {
  return (
    <section className="page pb-20 lg:pb-28" aria-labelledby="more-projects">
      <h2 id="more-projects" className="text-2xl font-semibold">
        Smaller projects
      </h2>
      <ul className="mt-6 border-t border-line">
        {smallProjects.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline"
          >
            <h3 className="font-semibold">{project.title}</h3>
            <p className="text-muted">{project.summary}</p>
            <a
              href={project.href}
              className="text-link"
              aria-label={`${project.title}: ${project.linkLabel}`}
            >
              {project.linkLabel}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
