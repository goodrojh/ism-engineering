import { Container, Eyebrow, Reveal } from './ui'
import { LeadForm } from './LeadForm'
import { company } from '../data/company'

export function CtaSection({
  eyebrow = 'Следующий шаг',
  title = (
    <>
      Пришлите планировки —
      <br />
      вернёмся с расчётом за 24 часа
    </>
  ),
  lead = 'Достаточно архитектурных планов и пары слов о задаче. Инженер проверит комплектность исходных данных, подсветит слабые места и пришлёт коммерческое предложение с фиксированной ценой и графиком.',
  source = 'Финальный блок',
}: {
  eyebrow?: string
  title?: React.ReactNode
  lead?: string
  source?: string
}) {
  return (
    <section className="px-5 sm:px-6 py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="rounded-[2rem] bg-graphite text-white p-7 sm:p-12 md:p-16 blueprint-grid-dark">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-start">
              <div>
                <Eyebrow dark>{eyebrow}</Eyebrow>
                <h2 className="mt-6 text-[2.15rem] sm:text-5xl md:text-[3.4rem] font-semibold leading-[1.04] tight">
                  {title}
                </h2>
                <p className="mt-7 text-white/55 text-lg leading-relaxed max-w-lg">{lead}</p>

                <div className="mt-10 flex flex-col gap-1">
                  <a
                    href={company.phoneHref}
                    className="text-2xl md:text-3xl font-semibold tight-1 hover:text-white/70 transition-colors"
                  >
                    {company.phone}
                  </a>
                  <a href={`mailto:${company.email}`} className="text-white/50 hover:text-white transition-colors">
                    {company.email}
                  </a>
                  <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/30">
                    {company.workHours}
                  </span>
                </div>
              </div>

              <LeadForm dark source={source} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
