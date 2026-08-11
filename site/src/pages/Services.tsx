import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Reveal, Section, SectionHeading } from '../components/ui'
import { asset } from '../lib/utils'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Услуги"
        title={
          <>
            Разделы
            <br />
            проектирования
          </>
        }
        lead="Девять направлений внутри одной команды: от обследования и аудита чужой документации до наружных сетей и авторского надзора. Разделы ведутся параллельно и увязываются между собой на общей модели."
        breadcrumbs={[{ label: 'Услуги' }]}
      />

      <Section className="!pt-4">
        <div className="grid md:grid-cols-2 gap-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={Math.min(i * 60, 300)}>
              <Link
                to={`/services/${s.slug}`}
                className="group h-full flex flex-col rounded-2xl border border-ink/10 bg-white overflow-hidden hover:border-ink/30 transition-colors duration-300"
              >
                <div className="relative aspect-16/9 overflow-hidden bg-ink/5">
                  <img
                    src={asset(`media/${s.image}`)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                    {s.code}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h2 className="text-2xl font-semibold tight-2 leading-snug">{s.title}</h2>
                  <p className="mt-3 text-ink/55 text-[15px] leading-relaxed flex-1">{s.short}</p>

                  <div className="mt-7 pt-5 border-t border-ink/10 flex items-end justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-ink/40">Стоимость</div>
                      {s.priceFrom > 0 ? (
                        <div className="mt-1 text-[15px] font-medium tabular-nums">
                          {s.priceFrom}–{s.priceTo} <span className="text-ink/45">₽/м²</span>
                        </div>
                      ) : (
                        <div className="mt-1 text-[15px] font-medium">По объёму работ</div>
                      )}
                    </div>
                    <span className="w-10 h-10 rounded-full bg-ink/[0.06] group-hover:bg-ink group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <div className="rounded-[2rem] border border-ink/10 bg-white p-8 md:p-14">
            <SectionHeading
              eyebrow="Важно"
              title="Комплект дешевле, чем сумма разделов"
              lead="Когда все инженерные разделы делает одна команда, исчезает самая дорогая статья расходов — согласование между подрядчиками. Задания смежникам передаются внутри, увязка идёт на общей модели, а ответственность за результат не размывается. При заказе от трёх разделов действует скидка, от пяти — увеличенная."
            />
          </div>
        </Reveal>
      </Section>

      <CtaSection source="Страница услуг" />
    </>
  )
}
