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
    <section className="mx-auto max-w-[1150px] px-5 pb-20 pt-16 sm:px-8 md:pt-24 lg:pb-28">
      <div>
        <p className="flex items-center gap-2 text-sm font-medium text-body">
          <span
            className={`h-2 w-2 rounded-full ${status.dot}`}
            aria-hidden
          />
          {role}
        </p>

        <h1 className="mt-5 max-w-[680px] text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
          I build reliable, scalable software  products for people use every day.
        </h1>

        <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-body">
          Two years shipping web platforms and backend services across e-commerce — from first prototype to final product.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover active:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View Projects
            <ArrowRight size={16} />
          </a>

          <a
            href="#"
            download
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-white px-6 text-[15px] font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-surface active:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
