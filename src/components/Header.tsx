import { useState, useCallback, useRef, useEffect } from 'react'
import { scrollToSection } from '../utils/scroll'

const HEADER_OFFSET = 80

type HeaderProps = {
  onOpenLeadModal: () => void
}

const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Membership', href: '#pricing' },
] as const

export function Header({ onOpenLeadModal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        scrollToSection(href.slice(1), HEADER_OFFSET)
      }
      closeMenu()
    },
    [closeMenu]
  )

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-open')
    } else {
      document.body.classList.remove('menu-open')
    }
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('button[aria-label="Menu"]')
      ) {
        closeMenu()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen, closeMenu])

  return (
    <header className="fixed top-0 w-full z-50 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="size-8 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">fitness_center</span>
            </div>
            <h2 className="text-white text-xl font-bold tracking-tight uppercase italic">
              IronPulse <span className="text-primary">Fitness</span>
            </h2>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="hidden sm:flex h-10 px-6 items-center justify-center rounded-lg bg-primary hover:bg-primary-dark transition-all text-white text-sm font-bold uppercase tracking-wide"
              onClick={onOpenLeadModal}
            >
              Join Now
            </button>
            <button
              type="button"
              className="lg:hidden text-white p-2 -m-2"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav overlay + panel */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-black/60"
          onClick={closeMenu}
          aria-hidden
        />
        <nav
          ref={navRef}
          className={`nav-mobile-panel fixed top-0 right-0 h-full w-[280px] max-w-[85vw] bg-[#0a0404] border-l border-white/10 shadow-2xl z-50 flex flex-col pt-24 px-6 ${
            menuOpen ? 'active' : ''
          }`}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-slate-300 hover:text-white text-sm font-medium transition-colors py-3 border-b border-white/5"
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="mt-6 h-10 px-6 rounded-lg bg-primary hover:bg-primary-dark transition-all text-white text-sm font-bold uppercase tracking-wide w-full"
            onClick={() => {
              closeMenu()
              onOpenLeadModal()
            }}
          >
            Join Now
          </button>
        </nav>
      </div>
    </header>
  )
}
