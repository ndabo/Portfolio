import Image from 'next/image'
import Link from 'next/link'
import { contact } from '@/lib/site'
import { projects } from '@/lib/projects'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="page relative z-10 pt-12 sm:pt-16 lg:flex lg:min-h-[36rem] lg:flex-col lg:justify-center lg:py-16">
        <h1 className="font-display text-[clamp(5rem,13vw,11rem)] uppercase leading-[0.85]">
          N’Famara
          <br />
          Dabo
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          I build machine learning and data systems that help people decide: when the power grid
          will peak, whether an autograph is real, what an AI model should be allowed to see.
        </p>
        <p className="mt-4 max-w-[34rem] text-muted">
          Computer Science and Economics at Brown, class of 2027. Division&nbsp;I basketball.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#work" className="button-primary">
            See my work
          </Link>
          <a href={contact.resume} className="button-quiet">
            Read my resume
          </a>
        </div>
      </div>

      <div className="relative mt-10 h-[26rem] overflow-hidden sm:h-[34rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[56%]">
        <Image
          src="/athletics/brown-45.jpg"
          alt="N’Famara Dabo, number 45 for Brown, walks out through red smoke before a game"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="hero-photo hero-mask object-cover object-[60%_38%]"
        />
      </div>

      <nav aria-label="Featured projects" className="relative z-10 border-t border-line bg-ground">
        <ul className="page grid sm:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug} className="border-line max-sm:border-b max-sm:last:border-0">
              <Link
                href={`/projects/${project.slug}`}
                className="block h-full py-5 pr-6 transition-colors duration-200 hover:text-crimson-text"
              >
                <span className="block font-semibold">{project.title}</span>
                <span className="mt-1 block text-sm text-muted">{project.context}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
