import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Container, Eyebrow, Reveal } from './ui'

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  breadcrumbs?: { label: string; to?: string }[]
  aside?: ReactNode
}) {
  return (
    <section className="px-5 sm:px-6 pt-[104px] pb-14 md:pt-[136px] md:pb-20 blueprint-grid">
      <Container>
        {breadcrumbs && (
          <Reveal>
            <nav className="flex items-center flex-wrap gap-1.5 mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
              <Link to="/" className="hover:text-ink transition-colors">
                Главная
              </Link>
              {breadcrumbs.map((b) => (
                <span key={b.label} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3" />
                  {b.to ? (
                    <Link to={b.to} className="hover:text-ink transition-colors">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-ink/70">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-16 items-end">
          <div>
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.5rem] sm:text-6xl md:text-[4.5rem] font-semibold leading-[0.99] tight">
                {title}
              </h1>
            </Reveal>
          </div>
          {(lead || aside) && (
            <Reveal delay={160}>
              {lead && <p className="text-ink/60 text-lg leading-relaxed">{lead}</p>}
              {aside}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}
