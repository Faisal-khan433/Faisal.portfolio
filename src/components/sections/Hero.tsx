
import {
  ArrowRight,
  Download,
} from 'lucide-react'

type HeroProps = {
  role: string
  status: {
    dot: string
  }
}

export default function Hero({ role, status }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#080F20]">

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-[1150px] px-5 py-20 sm:px-8 md:py-24 lg:py-28">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${status.dot}`}
              aria-hidden="true"
            />
            {role}
          </p>

          <h1 className="mt-5 max-w-[680px] text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            I build reliable, scalable software products for people use every day.
          </h1>

          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-slate-300">
            Two years shipping web platforms and backend services across e-commerce — from first prototype to final product.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-6 text-[15px] font-medium text-[#052014] transition-colors duration-150 hover:bg-emerald-400 active:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              View Projects
              <ArrowRight size={16} />
            </a>

            <a
              href="/resume.pdf"
              download="Muhammed-Faisal-Resume.pdf"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-600 bg-white/5 px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:border-slate-400 hover:bg-white/10 active:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
