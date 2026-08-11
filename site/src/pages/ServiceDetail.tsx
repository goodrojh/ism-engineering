import { Link, Navigate, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowUpRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Container, Reveal, Section } from '../components/ui'
import { asset } from '../lib/utils'
import { getService, services } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) return <Navigate to="/services" replace />

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 4)

  return (
    <>
      <PageHero
        eyebrow={`Раздел ${service.code}`}
        title={service.title}
        lead={service.short}
        breadcrumbs={[{ label: 'Услуги', to: '/services' }, { label: service.code }]}
      />

      <section className="px-5 sm:px-6">
        <Container>
          <Reveal>
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-21/9 min-h-[16rem] bg-ink/5">
              <img
                src={asset(`media/${service.image}`)}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-start">
          <div>
            <Reveal>
              <p className="text-xl md:text-[1.6rem] leading-[1.45] tight-1 text-ink/80">{service.lead}</p>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-14 text-2xl md:text-3xl font-semibold tight-2">Состав работ</h2>
              <ul className="mt-7 border-t border-ink/10">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-4 py-4 border-b border-ink/10">
                    <Check className="w-4 h-4 mt-1 shrink-0 text-ink/35" />
                    <span className="text-[15px] md:text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-12 rounded-2xl bg-graphite text-white p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-white/50" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    На чём заваливаются
                  </span>
                </div>
                <p className="mt-5 text-lg md:text-xl leading-relaxed text-white/85">{service.risk}</p>
                <p className="mt-5 text-white/45 text-[15px] leading-relaxed">
                  Такие замечания мы отлавливаем на внутреннем нормоконтроле — до подачи документов. Если что-то всё же
                  дошло до экспертизы, устраняем за свой счёт.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <aside className="lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-ink/10 bg-white p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Срок выпуска</div>
                <div className="mt-2 text-3xl font-semibold tight">{service.term}</div>

                {service.priceFrom > 0 ? (
                  <>
                    <div className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Стоимость</div>
                    <div className="mt-2 text-3xl font-semibold tight tabular-nums">
                      {service.priceFrom}–{service.priceTo}
                      <span className="text-ink/45 text-xl"> ₽/м²</span>
                    </div>
                    <p className="mt-3 text-[13px] text-ink/50 leading-relaxed">
                      Зависит от типа объекта и стадии. От 1 500 м² действует понижающий коэффициент.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Стоимость</div>
                    <p className="mt-2 text-[15px] text-ink/70 leading-relaxed">{service.risk}</p>
                  </>
                )}

                <div className="mt-7 pt-6 border-t border-ink/10">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 mb-3">Нормативы</div>
                  <div className="flex flex-wrap gap-2">
                    {service.norms.map((n) => (
                      <span key={n} className="rounded-full border border-ink/12 px-3 py-1.5 text-[12px] font-mono text-ink/60">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to="/pricing"
                  className="mt-7 w-full inline-flex items-center justify-center gap-3 rounded-full bg-ink text-white px-6 py-3.5 font-medium hover:bg-graphite-2 transition-colors"
                >
                  Рассчитать стоимость
                </Link>
              </div>

              <div className="rounded-2xl bg-ink text-white p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Гарантия</div>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                  Замечания экспертизы по этому разделу устраняем за свой счёт, без ограничения по количеству итераций —
                  до положительного заключения.
                </p>
                <Link
                  to="/guarantee"
                  className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium underline underline-offset-4 text-white/70 hover:text-white transition-colors"
                >
                  Условия <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold tight-2 mb-8">Смежные разделы</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70}>
              <Link
                to={`/services/${s.slug}`}
                className="group h-full flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 hover:border-ink/30 transition-colors duration-300"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink/40">{s.code}</span>
                  <h3 className="mt-3 text-lg font-semibold tight-1 leading-snug">{s.title}</h3>
                </div>
                <span className="mt-8 w-9 h-9 rounded-full bg-ink/[0.06] group-hover:bg-ink group-hover:text-white flex items-center justify-center transition-colors duration-200">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection
        source={`Раздел ${service.code}`}
        eyebrow={`Раздел ${service.code}`}
        title={
          <>
            Посчитаем {service.code}
            <br />
            по вашему объекту
          </>
        }
      />
    </>
  )
}
