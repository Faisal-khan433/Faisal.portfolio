
import { EXPERIENCE } from '../../data/portfolio'

type ExperienceProps = {
  SectionHeading: ({
    title,
    caption,
  }: {
    title: string
    caption?: string
  }) => JSX.Element
}

export default function Experience({ SectionHeading }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1150px] gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-24">
        <SectionHeading title="Experience" />

        <ol className="divide-y divide-line">
          {EXPERIENCE.map((job) => (
            <li
              key={job.company}
              className="grid gap-2 py-8 first:pt-0 last:pb-0 sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <p className="text-sm text-muted sm:pt-0.5">
                {job.period}
              </p>

              <div>
                <h3 className="text-lg font-semibold text-ink">
                  {job.title}{' '}
                  <span className="font-normal text-muted">
                    · {job.company}
                  </span>
                </h3>

                <p className="mt-2 text-[15px] leading-relaxed text-body">
                  {job.summary}
                </p>

                {job.highlights?.length > 0 && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-body">
                    {job.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                )}

                <p className="mt-3 text-sm text-muted">
                  {job.stack}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
