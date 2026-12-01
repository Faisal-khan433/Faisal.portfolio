
import { SKILLS } from '../../data/portfolio'

type SkillsProps = {
  SectionHeading: ({
    title,
    caption,
  }: {
    title: string
    caption?: string
  }) => JSX.Element
}

export default function Skills({ SectionHeading }: SkillsProps) {
  return (
    <section id="skills" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-[1150px] gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-24">
        <SectionHeading
          title="Skills"
          caption="Tools I use in production, not just tutorials."
        />

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {SKILLS.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold text-ink">{group.label}</h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-body"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
