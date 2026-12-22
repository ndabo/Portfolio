import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { contact } from '@/lib/site'

export default function Contact() {
  return (
    <footer id="contact">
      <div className="page py-20 lg:py-28">
        <h2 className="heading">Let’s talk</h2>
        <p className="mt-5 max-w-prose text-lg leading-relaxed">
          I graduate in May 2027 and I’m open to opportunities in machine learning, data and
          software engineering.
        </p>
        <a href={`mailto:${contact.email}`} className="button-primary mt-8">
          {contact.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <a href={contact.linkedin} className="text-link min-h-11">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href={contact.github} className="text-link min-h-11">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          <a href={contact.resume} className="text-link min-h-11">
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
