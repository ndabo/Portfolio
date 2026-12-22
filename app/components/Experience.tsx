import { roles, skills } from '@/lib/profile'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="page grid gap-16 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="lg:col-span-7">
          <h2 className="heading">Experience</h2>
          <ol className="mt-10 grid gap-10">
            {roles.map((role) => (
              <li key={role.org}>
                <h3 className="text-xl font-semibold">{role.title}</h3>
                <p className="mt-1 text-muted">
                  {role.org}, {role.dates}
                </p>
                <ul className="mt-3 grid max-w-prose list-disc gap-2 pl-5 marker:text-crimson-text">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5">
          <h2 className="heading">Skills</h2>
          <dl className="mt-10 grid gap-5">
            {skills.map((group) => (
              <div key={group.label}>
                <dt className="font-semibold">{group.label}</dt>
                <dd className="mt-1 text-muted">{group.items}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-semibold">Education</h3>
          <p className="mt-1 text-muted">
            Brown University, B.A. Computer Science and B.A. Economics, 3.6 GPA. Graduating May
            2027.
          </p>
        </div>
      </div>
    </section>
  )
}
