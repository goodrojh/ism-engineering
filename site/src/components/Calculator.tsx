import { useMemo, useState } from 'react'
import { Check, Zap } from 'lucide-react'
import { services } from '../data/services'
import { cx, formatRub } from '../lib/utils'
import { LeadForm } from './LeadForm'
import { Eyebrow, PillButton } from './ui'

/** Разделы, которые считаются по площади (наружные сети и аудит — индивидуально). */
const priced = services.filter((s) => s.priceFrom > 0)

const objectTypes = [
  { id: 'office', label: 'Офис, бизнес-центр', k: 1 },
  { id: 'retail', label: 'Ритейл, HoReCa', k: 1.15 },
  { id: 'warehouse', label: 'Склад, логистика', k: 0.75 },
  { id: 'industry', label: 'Производство', k: 1.25 },
  { id: 'medical', label: 'Медицина, лаборатория', k: 1.4 },
  { id: 'hotel', label: 'Отель, апартаменты', k: 1.1 },
  { id: 'datacenter', label: 'Дата-центр', k: 1.5 },
  { id: 'residential', label: 'Жилой комплекс', k: 0.9 },
]

const stages = [
  { id: 'p', label: 'Стадия П', hint: 'проектная документация, под экспертизу', k: 1 },
  { id: 'r', label: 'Стадия Р', hint: 'рабочая документация, под монтаж', k: 0.85 },
  { id: 'pr', label: 'П + Р', hint: 'полный цикл до сдачи объекта', k: 1.6 },
]

export function Calculator() {
  const [area, setArea] = useState(3000)
  const [objectType, setObjectType] = useState(objectTypes[0])
  const [stage, setStage] = useState(stages[0])
  const [selected, setSelected] = useState<string[]>(['ov', 'vk', 'eom'])
  const [express, setExpress] = useState(false)

  const toggle = (slug: string) =>
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))

  const result = useMemo(() => {
    const chosen = priced.filter((s) => selected.includes(s.slug))
    if (!chosen.length || area <= 0) return null

    // Скидка за объём: чем больше площадь, тем ниже удельная ставка.
    const volumeK = area >= 15000 ? 0.78 : area >= 5000 ? 0.88 : area >= 1500 ? 0.95 : 1
    // Скидка за комплект: увязка разделов между собой дешевле, чем поодиночке.
    const bundleK = chosen.length >= 5 ? 0.9 : chosen.length >= 3 ? 0.94 : 1
    const expressK = express ? 1.3 : 1

    const k = objectType.k * stage.k * volumeK * bundleK * expressK
    // Нижний порог: раздел не может стоить дешевле трудозатрат на его выпуск,
    // сколько бы маленьким ни был объект.
    const floorMin = chosen.length * 95_000 * stage.k * expressK
    const floorMax = chosen.length * 145_000 * stage.k * expressK
    const min = Math.max(floorMin, chosen.reduce((sum, s) => sum + s.priceFrom, 0) * area * k)
    const max = Math.max(floorMax, chosen.reduce((sum, s) => sum + s.priceTo, 0) * area * k)

    // Разделы ведутся параллельно, поэтому срок растёт медленнее, чем их число.
    const weeksBase = 2.5 + area / 5000 + Math.sqrt(chosen.length) * 1.6
    const weeks = Math.max(2, Math.round((express ? weeksBase / 1.4 : weeksBase) * stage.k * 10) / 10)

    return {
      min,
      max,
      weeksFrom: Math.max(2, Math.floor(weeks)),
      weeksTo: Math.ceil(weeks * 1.35),
      perSqm: min / area,
      count: chosen.length,
      saved: Math.round((1 - bundleK * volumeK) * 100),
    }
  }, [area, objectType, stage, selected, express])

  const summary = result
    ? `Объект: ${objectTypes.find((o) => o.id === objectType.id)?.label}, ${formatRub(area)} м². ` +
      `Стадия: ${stage.label}. Разделы: ${priced
        .filter((s) => selected.includes(s.slug))
        .map((s) => s.code)
        .join(', ')}. ${express ? 'Экспресс-срок. ' : ''}` +
      `Расчёт с сайта: ${formatRub(result.min)}–${formatRub(result.max)} ₽, ${result.weeksFrom}–${result.weeksTo} недель.`
    : ''

  return (
    <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-4">
      {/* ------------------------------ Ввод ------------------------------ */}
      <div className="rounded-3xl bg-white border border-ink/[0.08] p-6 sm:p-9">
        <Eyebrow>Калькулятор</Eyebrow>

        {/* Площадь */}
        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <label htmlFor="calc-area" className="text-[15px] font-medium text-ink/70">
              Площадь объекта
            </label>
            <div className="flex items-baseline gap-1.5">
              <input
                id="calc-area"
                type="number"
                min={300}
                max={80000}
                step={100}
                value={area}
                onChange={(e) => setArea(Math.max(0, Math.min(80000, Number(e.target.value) || 0)))}
                className="w-32 text-right text-3xl font-semibold tight tabular-nums bg-transparent outline-none border-b border-ink/15 focus:border-ink/60 transition-colors"
              />
              <span className="text-lg text-ink/40">м²</span>
            </div>
          </div>
          <input
            type="range"
            min={300}
            max={40000}
            step={100}
            value={Math.min(area, 40000)}
            onChange={(e) => setArea(Number(e.target.value))}
            className="w-full mt-5"
            aria-label="Площадь объекта, ползунок"
          />
          <div className="flex justify-between font-mono text-[11px] text-ink/35 mt-2">
            <span>300 м²</span>
            <span>40 000 м²</span>
          </div>
        </div>

        {/* Тип объекта */}
        <div className="mt-9">
          <div className="text-[15px] font-medium text-ink/70 mb-3">Тип объекта</div>
          <div className="flex flex-wrap gap-2">
            {objectTypes.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setObjectType(o)}
                className={cx(
                  'px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200',
                  objectType.id === o.id
                    ? 'bg-ink text-white border-ink'
                    : 'border-ink/12 text-ink/65 hover:border-ink/35 hover:text-ink',
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* Стадия */}
        <div className="mt-9">
          <div className="text-[15px] font-medium text-ink/70 mb-3">Стадия</div>
          <div className="grid sm:grid-cols-3 gap-2">
            {stages.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s)}
                className={cx(
                  'text-left px-4 py-3.5 rounded-xl border transition-colors duration-200',
                  stage.id === s.id ? 'bg-ink text-white border-ink' : 'border-ink/12 hover:border-ink/35',
                )}
              >
                <div className="font-medium text-[15px]">{s.label}</div>
                <div className={cx('text-xs mt-1 leading-snug', stage.id === s.id ? 'text-white/55' : 'text-ink/45')}>
                  {s.hint}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Разделы */}
        <div className="mt-9">
          <div className="flex items-baseline justify-between mb-3">
            <div className="text-[15px] font-medium text-ink/70">Разделы</div>
            <button
              type="button"
              onClick={() => setSelected(selected.length === priced.length ? [] : priced.map((s) => s.slug))}
              className="text-xs font-medium text-ink/45 hover:text-ink underline underline-offset-4"
            >
              {selected.length === priced.length ? 'Снять всё' : 'Выбрать все'}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {priced.map((s) => {
              const on = selected.includes(s.slug)
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => toggle(s.slug)}
                  className={cx(
                    'flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-colors duration-200',
                    on ? 'border-ink/70 bg-ink/[0.03]' : 'border-ink/10 hover:border-ink/30',
                  )}
                >
                  <span
                    className={cx(
                      'w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors',
                      on ? 'bg-ink border-ink text-white' : 'border-ink/25',
                    )}
                  >
                    {on && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink/40">{s.code}</span>
                    <span className="block text-[14px] font-medium leading-tight truncate">{s.title}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Экспресс */}
        <button
          type="button"
          onClick={() => setExpress((v) => !v)}
          className={cx(
            'mt-4 w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-colors duration-200',
            express ? 'border-ink/70 bg-ink/[0.03]' : 'border-ink/10 hover:border-ink/30',
          )}
        >
          <span
            className={cx(
              'w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors',
              express ? 'bg-ink border-ink text-white' : 'border-ink/25',
            )}
          >
            {express && <Check className="w-3.5 h-3.5" />}
          </span>
          <Zap className="w-4 h-4 text-ink/50" />
          <span className="text-[14px] font-medium">Экспресс-срок — выделенная группа, наценка 30%</span>
        </button>
      </div>

      {/* ---------------------------- Результат ---------------------------- */}
      <div className="rounded-3xl bg-graphite text-white p-6 sm:p-9 flex flex-col blueprint-grid-dark">
        <Eyebrow dark>Предварительный расчёт</Eyebrow>

        {result ? (
          <>
            <div className="mt-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Стоимость проекта</div>
              <div className="mt-3 text-[2.1rem] sm:text-[2.6rem] font-semibold tight leading-none tabular-nums">
                {formatRub(result.min)}
                <span className="text-white/35"> — </span>
                {formatRub(result.max)}
                <span className="text-white/50 text-2xl"> ₽</span>
              </div>
              <div className="mt-3 text-sm text-white/45">
                {Math.round(result.perSqm)}–{Math.round(result.max / area)} ₽ за м² · {result.count}{' '}
                {result.count === 1 ? 'раздел' : result.count < 5 ? 'раздела' : 'разделов'}
                {result.saved > 0 && <span className="text-white/70"> · скидка {result.saved}%</span>}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Срок выпуска</div>
              <div className="mt-3 text-[2.1rem] sm:text-[2.6rem] font-semibold tight leading-none tabular-nums">
                {result.weeksFrom}–{result.weeksTo}
                <span className="text-white/50 text-2xl"> недель</span>
              </div>
              <div className="mt-3 text-sm text-white/45">С момента получения полного комплекта исходных данных</div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 space-y-2.5">
              {[
                'Замечания экспертизы — за наш счёт',
                'Цена и срок фиксируются в договоре',
                'Просрочка по нашей вине — минус 0,5% в день',
              ].map((t) => (
                <div key={t} className="flex items-start gap-2.5 text-[14px] text-white/70">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-white/45" />
                  {t}
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-relaxed text-white/35">
              Расчёт предварительный и не является офертой. Точная стоимость определяется после изучения планировок и
              технического задания — это занимает не больше суток.
            </p>

            <div className="mt-6">
              <PillButton href="#calc-lead" variant="light" size="md" className="w-full sm:w-auto">
                Зафиксировать цену
              </PillButton>
            </div>
          </>
        ) : (
          <div className="mt-10 flex-1 flex items-center">
            <p className="text-white/45 text-lg leading-relaxed">
              Выберите хотя бы один раздел — покажем вилку по стоимости и сроку прямо здесь.
            </p>
          </div>
        )}
      </div>

      {/* ---------------------------- Заявка ---------------------------- */}
      <div id="calc-lead" className="lg:col-span-2 rounded-3xl bg-white border border-ink/[0.08] p-6 sm:p-9 scroll-mt-24">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold tight-2 leading-tight">
              Зафиксируем эту цену
              <br />
              в коммерческом предложении
            </h3>
            <p className="mt-4 text-ink/60 leading-relaxed max-w-md">
              Оставьте контакты — инженер проверит исходные данные и в течение 24 рабочих часов пришлёт КП с
              фиксированной стоимостью, составом разделов и календарным графиком.
            </p>
          </div>
          <LeadForm source="Калькулятор" prefill={summary} />
        </div>
      </div>
    </div>
  )
}
