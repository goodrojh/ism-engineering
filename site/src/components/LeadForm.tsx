import { useState, type FormEvent } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { company } from '../data/company'
import { cx } from '../lib/utils'
import { PillButton } from './ui'

/**
 * Сайт статический, своего бэкенда у него нет.
 * Пока FORM_ENDPOINT пустой — заявка открывается в почтовом клиенте с уже
 * заполненным письмом. Чтобы заявки падали на почту автоматически, заведите
 * форму на любом приёмнике (Formspree, Getform, formcarry, свой webhook)
 * и вставьте сюда его URL — код ниже уже умеет с ним работать.
 */
const FORM_ENDPOINT = '' // ⚠️ ПОДСТАВИТЬ URL ПРИЁМНИКА ЗАЯВОК

type Props = {
  dark?: boolean
  compact?: boolean
  source?: string
  prefill?: string
}

export function LeadForm({ dark = false, compact = false, source = 'Форма на сайте', prefill = '' }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const inputClass = cx(
    'w-full rounded-xl px-4 py-3.5 text-[15px] outline-none transition-colors duration-200 border',
    dark
      ? 'bg-white/[0.04] border-white/15 text-white placeholder:text-white/35 focus:border-white/45'
      : 'bg-white border-ink/12 text-ink placeholder:text-ink/35 focus:border-ink/45',
  )

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('Источник', source)

    setState('sending')

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        })
        setState(res.ok ? 'done' : 'error')
        if (res.ok) form.reset()
      } catch {
        setState('error')
      }
      return
    }

    // Фолбэк без бэкенда: собираем письмо и отдаём почтовому клиенту.
    const lines = [...data.entries()].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`)
    const body = encodeURIComponent(lines.join('\n'))
    const subject = encodeURIComponent(`Заявка с сайта ${company.name} — ${source}`)
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
    setState('done')
    form.reset()
  }

  if (state === 'done') {
    return (
      <div
        className={cx(
          'rounded-2xl p-8 flex flex-col items-start gap-4',
          dark ? 'bg-white/[0.05] border border-white/12' : 'bg-white border border-ink/10',
        )}
      >
        <span
          className={cx(
            'w-12 h-12 rounded-full flex items-center justify-center',
            dark ? 'bg-white text-ink' : 'bg-ink text-white',
          )}
        >
          <Check className="w-6 h-6" />
        </span>
        <div>
          <div className={cx('text-2xl font-semibold tight-1', dark ? 'text-white' : 'text-ink')}>Заявка принята</div>
          <p className={cx('mt-2 text-[15px] leading-relaxed', dark ? 'text-white/60' : 'text-ink/60')}>
            Инженер посмотрит исходные данные и вернётся с расчётом в течение 24 рабочих часов. Если вопрос срочный —
            звоните: {company.phone}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setState('idle')}
          className={cx('text-sm font-medium underline underline-offset-4', dark ? 'text-white/50' : 'text-ink/50')}
        >
          Отправить ещё одну
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <div className={cx('grid gap-3', compact ? 'grid-cols-1' : 'sm:grid-cols-2')}>
        <input name="Имя" required placeholder="Как к вам обращаться" className={inputClass} autoComplete="name" />
        <input
          name="Телефон"
          required
          type="tel"
          placeholder="Телефон"
          className={inputClass}
          autoComplete="tel"
          inputMode="tel"
        />
      </div>
      {!compact && (
        <div className="grid sm:grid-cols-2 gap-3">
          <input name="Почта" type="email" placeholder="Почта (необязательно)" className={inputClass} autoComplete="email" />
          <input name="Объект" placeholder="Тип объекта и площадь, м²" className={inputClass} />
        </div>
      )}
      <textarea
        name="Задача"
        rows={compact ? 2 : 3}
        defaultValue={prefill}
        placeholder="Что нужно спроектировать? Какие разделы, что уже есть из исходных данных"
        className={cx(inputClass, 'resize-none')}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-1">
        <PillButton size="md">
          {state === 'sending' ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Отправляем
            </span>
          ) : (
            'Получить расчёт за 24 часа'
          )}
        </PillButton>
        <p className={cx('text-xs leading-relaxed max-w-xs', dark ? 'text-white/40' : 'text-ink/45')}>
          Нажимая кнопку, вы соглашаетесь с{' '}
          <a href="#" className="underline underline-offset-2">
            политикой обработки персональных данных
          </a>
          .
        </p>
      </div>

      {state === 'error' && (
        <p className="text-sm text-red-500">
          Не получилось отправить. Напишите напрямую: {company.email} или {company.phone}.
        </p>
      )}
    </form>
  )
}
