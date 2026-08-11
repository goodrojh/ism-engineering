import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { Wordmark } from './Logo'
import { PillButton } from './ui'
import { company, nav } from '../data/company'
import { cx } from '../lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'bg-canvas/85 backdrop-blur-xl border-b border-ink/[0.07]' : 'bg-transparent',
        )}
      >
        <div className="max-w-[88rem] mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-6">
          <Link to="/" aria-label={`${company.name} — на главную`} className="shrink-0">
            <Wordmark iconClass="w-7 h-7" textClass="text-[1.35rem]" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cx(
                    'text-[15px] font-medium transition-colors duration-200',
                    isActive ? 'text-ink' : 'text-ink/55 hover:text-ink',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={company.phoneHref}
              className="hidden md:inline-flex items-center gap-2 text-[15px] font-medium text-ink/70 hover:text-ink transition-colors"
            >
              <Phone className="w-4 h-4" />
              {company.phone}
            </a>
            <PillButton to="/contacts" size="sm" arrow={false} className="hidden sm:inline-flex">
              Получить расчёт
            </PillButton>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 -mr-2 inline-flex items-center justify-center text-ink"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню */}
      <div
        className={cx(
          'fixed inset-0 z-40 bg-canvas lg:hidden transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
      >
        <div className="h-[68px]" />
        <nav className="px-5 pt-6 flex flex-col">
          {nav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="py-4 border-b border-ink/[0.08] text-3xl font-semibold tight flex items-baseline gap-4"
            >
              <span className="font-mono text-xs text-ink/30">{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </NavLink>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <PillButton to="/contacts" size="lg">
              Получить расчёт за 24 часа
            </PillButton>
            <a href={company.phoneHref} className="text-center py-3 text-lg font-medium text-ink/70">
              {company.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
