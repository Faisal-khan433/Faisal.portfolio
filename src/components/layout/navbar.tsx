
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../../data/portfolio'

type NavbarProps = {
  name: string
}

export default function Navbar({ name }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1150px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="text-[15px] font-semibold tracking-tight text-ink"
        >
          {name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-sm font-medium text-body transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#contact"
              className="inline-flex h-9 items-center rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <ul className="border-t border-line bg-white px-5 py-3 md:hidden">
          {[...NAV, { id: 'contact', label: 'Contact' }].map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-[15px] font-medium text-body"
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
