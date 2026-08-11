import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { BackgroundVideo, Reveal, Section, SectionHeading, Stat } from '../components/ui'
import { asset } from '../lib/utils'
import { company, stats } from '../data/company'

const principles = [
  [
    'Считаем до того, как чертим',
    'Расчёты — теплотехника, воздухообмены, нагрузки, гидравлика — делаются в начале, а не подгоняются под уже нарисованные схемы. Это дольше на старте и дешевле на выходе.',
  ],
  [
    'Проверяет не автор',
    'Нормоконтроль ведёт инженер, не участвовавший в разработке. Своё видишь хуже чужого — это не про квалификацию, а про физиологию внимания.',
  ],
  [
    'Один разговор — одна цифра',
    'Мы не даём заниженную оценку, чтобы зайти в проект, и не увеличиваем счёт по ходу. Цена и календарный план из коммерческого предложения переезжают в договор без изменений.',
  ],
  [
    'Документация принадлежит вам',
    'Исходники, модель, спецификации — всё передаётся заказчику. Мы не удерживаем клиента невозможностью работать без нас.',
  ],
]

const team = [
  ['ГИП', 'Аттестация НОПРИЗ, 15+ лет', 'Ведёт объект целиком, отвечает за увязку разделов и защиту в экспертизе'],
  ['Инженеры-проектировщики', 'от 10 лет по профилю', 'Отдельный специалист на каждый раздел, а не универсал на всё'],
  ['Нормоконтролёр', '12+ лет практики', 'Проверяет чужие проекты по чек-листу требований экспертизы'],
  ['BIM-координатор', 'Revit, Navisworks', 'Собирает разделы в общую модель и ведёт отчёт по ошибкам увязки'],
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="О компании"
        title={
          <>
            Проектная
            <br />
            организация,
            <br />
            а не студия
          </>
        }
        lead={`${company.tagline}. ${company.geo}. Работаем с объектами от 300 м² — там, где цена инженерной ошибки измеряется миллионами, а не тысячами.`}
        breadcrumbs={[{ label: 'О компании' }]}
      />

      <section className="px-5 sm:px-6">
        <div className="max-w-[88rem] mx-auto">
          <Reveal>
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-21/9 min-h-[18rem] bg-ink/5">
              <BackgroundVideo src={asset('media/bim.mp4')} poster={asset('media/bim.webp')} />
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <Stat {...s} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <Reveal>
            <SectionHeading eyebrow="Принципы" title={<>Четыре правила, которые мы не нарушаем</>} />
          </Reveal>
          <Reveal delay={120}>
            <div className="border-t border-ink/12">
              {principles.map(([t, d], i) => (
                <div key={t} className="flex gap-6 py-7 border-b border-ink/12">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-ink/35 pt-1.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tight-1">{t}</h3>
                    <p className="mt-2.5 text-ink/60 text-[15px] leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <SectionHeading
            eyebrow="Команда"
            title="Кто работает над объектом"
            lead="До подписания договора мы называем поимённо, кто ведёт ваш проект, и даём с ним созвониться. Это нормальная практика, которой почему-то почти никто не пользуется."
          />
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {team.map(([role, exp, what], i) => (
            <Reveal key={role} delay={i * 80}>
              <div className="h-full rounded-2xl border border-ink/10 bg-white p-7">
                <h3 className="text-xl font-semibold tight-1 leading-snug">{role}</h3>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink/40">{exp}</div>
                <p className="mt-5 text-ink/55 text-[14px] leading-relaxed">{what}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <div className="rounded-[2rem] bg-graphite text-white p-8 md:p-14 blueprint-grid-dark">
            <SectionHeading dark eyebrow="Документы" title="Допуски и ответственность" />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {[
                ['Членство в СРО', `${company.sroFull}. Реестровый номер ${company.sroNumber}, с ${company.sroSince}`],
                ['Право на проектирование', `${company.sroRight} — подтверждено выпиской из единого реестра НОПРИЗ`],
                ['Уровень ответственности', company.sroLevel],
                ['Юридическое лицо', `${company.legalNameFull}. ИНН ${company.inn}, КПП ${company.kpp}, ОГРН ${company.ogrn}`],
                ['Руководитель', `Генеральный директор — ${company.director}`],
                ['Договор', 'Фиксированная цена, согласованный календарный план, штраф за просрочку, гарантия по экспертизе'],
              ].map(([t, d]) => (
                <div key={t}>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">{t}</div>
                  <p className="mt-3 text-white/75 text-[15px] leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaSection source="Страница о компании" />
    </>
  )
}
