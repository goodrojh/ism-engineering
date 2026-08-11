import { useEffect, useState } from 'react'
import { cx } from '../lib/utils'
import { company } from '../data/company'

/** Классический «самолётик» Telegram. */
export function TelegramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.417 15.181 9.02 20.765c.568 0 .814-.244 1.109-.537l2.663-2.545 5.518 4.041c1.012.564 1.725.267 1.998-.931L23.93 3.821c.321-1.496-.541-2.081-1.527-1.714L1.114 10.213c-1.457.564-1.436 1.375-.247 1.741l5.443 1.693L18.953 5.99c.598-.394 1.14-.176.693.218z" />
    </svg>
  )
}

/**
 * MAX — фирменный знак мессенджера не воспроизводим (нет исходника и прав
 * на использование), поэтому берём нейтральный значок сообщения. Название
 * даётся текстом рядом и во всплывающей подписи.
 */
export function MaxIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const channels = [
  { id: 'telegram', label: 'Telegram', href: company.telegram, Icon: TelegramIcon },
  { id: 'max', label: 'MAX', href: company.max, Icon: MaxIcon },
] as const

/** Ряд кнопок мессенджеров — для тёмных блоков (страница контактов, подвал). */
export function MessengerLinks({ className = '' }: { className?: string }) {
  return (
    <div className={cx('flex flex-wrap gap-2.5', className)}>
      {channels.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] font-medium hover:bg-white/10 transition-colors"
        >
          <Icon className="w-4 h-4" />
          {label}
        </a>
      ))}
    </div>
  )
}

/**
 * Плавающий блок связи: всегда под рукой, но не перекрывает контент.
 * Появляется после небольшой прокрутки, на hover раскрывает подпись.
 */
export function FloatingMessengers() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cx(
        'fixed z-40 right-4 sm:right-6 bottom-5 sm:bottom-7 flex flex-col gap-3 print:hidden',
        'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none',
      )}
    >
      {channels.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Написать в ${label}`}
          className="group relative flex items-center justify-end"
        >
          {/* Подпись выезжает влево из-под кнопки */}
          <span
            className={cx(
              'absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-ink text-white',
              'px-3.5 py-1.5 text-[13px] font-medium shadow-lg',
              'opacity-0 translate-x-1 pointer-events-none transition-all duration-200',
              'group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100',
            )}
          >
            {label}
          </span>
          <span
            className={cx(
              'w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center',
              'bg-ink text-white shadow-[0_6px_24px_rgba(0,0,0,0.18)]',
              'transition-transform duration-200 group-hover:scale-105 group-active:scale-95',
              'ring-0 group-hover:ring-4 group-hover:ring-ink/10',
            )}
          >
            <Icon className="w-[1.35rem] h-[1.35rem]" />
          </span>
        </a>
      ))}
    </div>
  )
}
