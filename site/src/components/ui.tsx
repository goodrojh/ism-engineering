import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cx, useCountUp, useReveal } from '../lib/utils'

/* ------------------------------------------------------------------ */
/* Обёртки                                                             */
/* ------------------------------------------------------------------ */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={cx('max-w-[88rem] mx-auto w-full', className)}>{children}</div>
}

export function Section({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cx('px-5 sm:px-6 py-20 md:py-28', className)}>
      <Container>{children}</Container>
    </section>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={cx('reveal', visible && 'is-visible', className)}
      style={{ ['--reveal-delay' as string]: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Кнопки                                                              */
/* ------------------------------------------------------------------ */

type PillProps = {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'dark' | 'light' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  arrow?: boolean
}

export function PillButton({
  children,
  to,
  href,
  onClick,
  variant = 'dark',
  size = 'md',
  className = '',
  arrow = true,
}: PillProps) {
  const sizes = {
    sm: arrow ? 'text-sm pl-5 pr-1.5 py-1.5 gap-2' : 'text-sm px-5 py-2.5 gap-2',
    md: arrow ? 'text-base pl-7 pr-2 py-2 gap-3' : 'text-base px-7 py-3 gap-2',
    lg: arrow ? 'text-base md:text-lg pl-8 pr-2 py-2 gap-3' : 'text-base md:text-lg px-8 py-3.5 gap-2',
  }
  const variants = {
    dark: 'bg-ink text-white hover:bg-graphite-2',
    light: 'bg-white text-ink hover:bg-white/85',
    outline: 'bg-transparent text-ink border border-ink/20 hover:border-ink/60 hover:bg-ink/[0.03]',
  }
  const circle = {
    dark: 'bg-white text-ink',
    light: 'bg-ink text-white',
    outline: 'bg-ink text-white',
  }
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const pad = size === 'sm' ? 'p-1.5' : 'p-2'

  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {arrow && (
        <span className={cx('rounded-full shrink-0 transition-transform duration-300 group-hover:translate-x-0.5', circle[variant], pad)}>
          <ArrowRight className={iconSize} />
        </span>
      )}
    </>
  )

  const base = cx(
    'group inline-flex items-center justify-center rounded-full font-medium transition-colors duration-200 select-none',
    sizes[size],
    variants[variant],
    className,
  )

  if (to) return <Link to={to} className={base}>{inner}</Link>
  if (href) return <a href={href} className={base}>{inner}</a>
  return <button type={onClick ? 'button' : 'submit'} onClick={onClick} className={base}>{inner}</button>
}

export function TextLink({
  children,
  to,
  href,
  className = '',
  dark = false,
}: {
  children: ReactNode
  to?: string
  href?: string
  className?: string
  dark?: boolean
}) {
  const inner = (
    <>
      <span
        className={cx(
          'w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200',
          dark ? 'bg-white/10 group-hover:bg-white/20' : 'bg-ink/[0.07] group-hover:bg-ink/[0.14]',
        )}
      >
        <ArrowUpRight className="w-4 h-4" />
      </span>
      <span className="font-medium">{children}</span>
    </>
  )
  const base = cx('group inline-flex items-center gap-3', className)
  if (to) return <Link to={to} className={base}>{inner}</Link>
  return <a href={href} className={base}>{inner}</a>
}

/* ------------------------------------------------------------------ */
/* Типографика                                                         */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={cx(
        'inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]',
        dark ? 'text-white/45' : 'text-ink/45',
      )}
    >
      <span className={cx('w-5 h-px', dark ? 'bg-white/30' : 'bg-ink/25')} />
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <div className="mb-5">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2
        className={cx(
          'text-[2.15rem] sm:text-5xl md:text-[3.5rem] font-semibold leading-[1.03] tight',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cx('mt-6 text-lg md:text-xl leading-relaxed max-w-2xl', dark ? 'text-white/60' : 'text-ink/60')}>
          {lead}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Счётчик                                                             */
/* ------------------------------------------------------------------ */

export function Stat({
  value,
  suffix = '',
  label,
  hint,
  decimals = 0,
  dark = false,
}: {
  value: number
  suffix?: string
  label: string
  hint?: string
  decimals?: number
  dark?: boolean
}) {
  const { ref, visible } = useReveal(0.4)
  const shown = useCountUp(value, visible, 1500, decimals)
  return (
    <div ref={ref}>
      <div className={cx('text-4xl md:text-5xl font-semibold tight tabular-nums', dark ? 'text-white' : 'text-ink')}>
        {decimals > 0 ? shown.toFixed(decimals).replace('.', ',') : Math.round(shown)}
        {suffix}
      </div>
      <div className={cx('mt-3 text-[15px] leading-snug', dark ? 'text-white/65' : 'text-ink/65')}>{label}</div>
      {hint && (
        <div className={cx('mt-1.5 font-mono text-[11px] uppercase tracking-wider', dark ? 'text-white/30' : 'text-ink/35')}>
          {hint}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Бегущая строка                                                      */
/* ------------------------------------------------------------------ */

export function Marquee({
  items,
  duration = 40,
  className = '',
  itemClassName = '',
}: {
  items: string[]
  duration?: number
  className?: string
  itemClassName?: string
}) {
  return (
    <div className={cx('overflow-hidden marquee-mask', className)}>
      <div className="marquee-track" style={{ ['--marquee-duration' as string]: `${duration}s` }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={`${copy}-${item}`} className={cx('mx-6 shrink-0 whitespace-nowrap', itemClassName)}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Фоновое видео                                                       */
/* ------------------------------------------------------------------ */

export function BackgroundVideo({ src, poster, className = '' }: { src: string; poster?: string; className?: string }) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      className={cx('absolute inset-0 w-full h-full object-cover', className)}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
