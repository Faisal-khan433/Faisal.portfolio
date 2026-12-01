
import { FACTS } from '../../data/portfolio'

type AboutProps = {
  SectionHeading: ({
    title,
    caption,
  }: {
    title: string
    caption?: string
  }) => JSX.Element
}

export default function About({ SectionHeading }: AboutProps) {
  return (
    <section id="about" className="scroll-mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1150px] gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-24">
        <SectionHeading title="About" />

        <div className="max-w-[680px]">
          <p className="text-xl leading-relaxed text-ink sm:text-[22px]">
            I'm a full-stack engineer who cares about clean architecture, measurable performance and
            teams that ship with confidence.
          </p>

          <p className="mt-5 text-base leading-relaxed text-body">
            Dynamic software Engineering professional adapt at crafting and maintaining impactful applications. Skilled in utilizing Node.js, Express, JavaScript, MongoDB, React, and SQL. Collaborative team player experienced in agile methodologies, dedicated to innovating efficient software solutions that align with requirements.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
