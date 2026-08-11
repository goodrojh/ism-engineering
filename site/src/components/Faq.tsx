import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faq } from '../data/company'
import { cx } from '../lib/utils'

export function Faq({ items = faq }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="border-t border-ink/10">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-b border-ink/10">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 py-7 text-left group"
            >
              <span
                className={cx(
                  'text-lg md:text-2xl font-medium tight-1 leading-snug transition-colors duration-200',
                  isOpen ? 'text-ink' : 'text-ink/70 group-hover:text-ink',
                )}
              >
                {item.q}
              </span>
              <span
                className={cx(
                  'shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300',
                  isOpen ? 'bg-ink text-white rotate-45' : 'bg-ink/[0.06] text-ink group-hover:bg-ink/[0.12]',
                )}
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            <div
              className="grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="pb-8 pr-12 text-ink/60 text-[15px] md:text-lg leading-relaxed max-w-3xl">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
