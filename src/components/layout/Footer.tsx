
import { Github, Linkedin, Phone, MessageCircle } from 'lucide-react'

type FooterProps = {
  name: string
  location: string
  phone: string
}

export default function Footer({ name, location, phone }: FooterProps) {
  const whatsappNumber = phone.replace(/\D/g, '')

  return (
    <footer id="contact" className="scroll-mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-[1150px] px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Let's talk.
            </h2>

            <p className="mt-2 text-body">
              Have an opportunity or a project in mind? Feel free to reach out.
              I'd love to connect.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 text-lg font-medium text-accent hover:text-accent-hover"
              >
                <Phone size={18} />
                {phone}
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle size={17} />
                WhatsApp Me
              </a>
            </div>
          </div>

          <ul className="flex gap-2">
            <li>
              <a
                href="https://www.linkedin.com/in/muhammed-faisal1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-body transition-colors duration-150 hover:border-ink hover:text-ink"
              >
                <Linkedin size={18} />
              </a>
            </li>

            <li>
              <a
                href="https://github.com/Faisal-khan433"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-body transition-colors duration-150 hover:border-ink hover:text-ink"
              >
                <Github size={18} />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {name}</p>
          <p>{location}</p>
        </div>
      </div>
    </footer>
  )
}
