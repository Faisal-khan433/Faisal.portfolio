import { args, status } from '../data/portfolio'

import Navbar from '../components/layout/navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'



type Props = Partial<typeof args>


export default function Homepage(props: Props) {
  const { name, role, location, phone } = { ...args, ...props }
 
  return (
    <div className="min-h-full bg-white font-sans text-ink">
      {/* Navigation */}
      <Navbar name={name} />

      <main id="top">
        {/* Hero */}
        <Hero role={role} status={status} />

        {/* About */}
        <About SectionHeading={SectionHeading} />

        {/* Skills */}
        <Skills SectionHeading={SectionHeading} />

        {/* Experience */}
        <Experience SectionHeading={SectionHeading} />

        {/* Projects */}
        <Projects SectionHeading={SectionHeading} />
      </main>

      
      {/* Footer */}
      <Footer name={name} location={location} phone={phone} />
    </div>
  )
}


function SectionHeading({ title, caption }: { title: string; caption?: string }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{title}</h2>
      {caption && <p className="mt-2 max-w-[260px] text-[15px] leading-relaxed text-muted sm:max-w-none lg:max-w-[260px]">{caption}</p>}
    </div>
  )
}

export const argTypes = {
  name: { control: 'text' },
  role: { control: 'text' },
  location: { control: 'text' },
  availability: {
    control: 'radio',
    options: ['open', 'interviewing', 'unavailable'],
  },
  Phone: { control: 'text' },
}