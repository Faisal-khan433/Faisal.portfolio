
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../../data/portfolio'

type NavbarProps = {
  name: string
}

export default function Navbar({ name }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#080F20]/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1150px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-tight text-white transition-colors hover:text-emerald-400"
        >
          {name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-emerald-400"
              >
                {item.label}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#contact"
              className="inline-flex h-9 items-center rounded-lg border border-slate-600 px-4 text-sm font-medium text-white transition-colors duration-150 hover:border-emerald-400 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Contact
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <ul className="border-t border-slate-800 bg-[#080F20] px-5 py-3 md:hidden">
          {[...NAV, { id: 'contact', label: 'Contact' }].map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-[15px] font-medium text-slate-300 transition-colors hover:text-emerald-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
