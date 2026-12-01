
import { ArrowUpRight, Github } from 'lucide-react'
import { args, PROJECTS } from '../../data/portfolio'

type ProjectsProps = {
  SectionHeading: ({
    title,
    caption,
  }: {
    title: string
    caption?: string
  }) => JSX.Element
}

export default function Projects({ SectionHeading }: ProjectsProps) {
  return (
    <section id="projects" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-[1150px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            title="Selected projects"
            caption="A few things I've designed, built and shipped."
          />

          <a
            href={args.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-accent hover:text-accent-hover"
          >
            All projects on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <li key={p.title}>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_8px_24px_rgba(17,24,39,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-surface">
                  <img
                    src={p.image}
                    alt={`${p.title} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-muted">{p.type}</p>

                  <h3 className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold text-ink">
                    {p.title}
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent"
                    />
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-body">
                    {p.summary}
                  </p>

                  <p className="mt-4 text-sm font-medium text-ink">
                    {p.result}
                  </p>

                  <div className="mt-auto pt-6">
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-4 text-sm text-muted">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>

                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                      <Github size={17} />
                      View Source Code
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
