import { Check, X } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Faq } from '../components/Faq'
import { Container, Eyebrow, Reveal, Section, SectionHeading } from '../components/ui'
import { asset } from '../lib/utils'
import { BackgroundVideo } from '../components/ui'

const covered = [
  'Замечания государственной и негосударственной экспертизы по нашим разделам',
  'Любое количество итераций доработки — счёт за них не выставляется',
  'Ответы на запросы эксперта и участие в совещаниях',
  'Корректировка расчётов, схем, планов и спецификаций',
  'Повторная подача документации в экспертизу',
  'Сопровождение до получения положительного заключения',
]

const notCovered = [
  'Изменение технического задания после старта работ',
  'Замечания к чужим разделам, которые мы не разрабатывали',
  'Изменение архитектурных или конструктивных решений заказчиком',
  'Новые требования, появившиеся из-за смены назначения помещений',
  'Пошлины и стоимость услуг самой экспертизы',
]

const guaranteeFaq = [
  {
    q: 'Почему вы вообще можете давать такую гарантию?',
    a: 'Потому что до подачи проект проходит внутренний нормоконтроль у инженера, который его не разрабатывал, по чек-листу, собранному из реальных замечаний экспертизы за последние годы. Этот этап стоит нам примерно 8% трудозатрат по проекту и снимает подавляющее большинство рисков ещё до того, как документация уходит из офиса.',
  },
  {
    q: 'Это записано в договоре или это маркетинг?',
    a: 'В договоре, отдельным разделом. Там же зафиксированы стоимость, согласованный с вами календарный план и штраф за просрочку по нашей вине. Мы отправляем проект договора до подписания — можете передать его юристу и убедиться в формулировках.',
  },
  {
    q: 'А если экспертиза требует того, чего нет в нормах?',
    a: 'Такое случается. В этом случае мы готовим мотивированный ответ со ссылками на нормативные документы и отстаиваем решение. Если эксперт настаивает и требование не противоречит здравому смыслу — вносим правку, всё равно за свой счёт.',
  },
  {
    q: 'Что если объект уже завернули без нас?',
    a: 'Берём проект на экспресс-аудит: разбираем замечания, отделяем быстрые правки от того, что требует пересчёта, и даём стоимость доработки. Аудит бесплатный, если доработку заказываете у нас. После доработки гарантия распространяется на те разделы, которые переработали мы.',
  },
]

export default function Guarantee() {
  return (
    <>
      <PageHero
        eyebrow="Ключевой оффер"
        title={
          <>
            Экспертиза —
            <br />
            наша зона
            <br />
            ответственности
          </>
        }
        lead="Самый дорогой риск в проектировании — не стоимость работ, а потерянное время. Отрицательное заключение отодвигает стройку на месяцы, а иногда и на сезон. Мы забираем этот риск себе."
        breadcrumbs={[{ label: 'Гарантия' }]}
      />

      {/* Главный блок обязательства */}
      <section className="px-5 sm:px-6">
        <Container>
          <Reveal>
            <div className="rounded-[2rem] bg-ink text-white p-8 sm:p-12 md:p-16">
              <Eyebrow dark>Формулировка обязательства</Eyebrow>
              <p className="mt-8 text-[1.6rem] sm:text-4xl md:text-[3.1rem] font-semibold leading-[1.12] tight max-w-5xl">
                Все замечания экспертизы по разработанным нами разделам мы устраняем за свой счёт, без ограничения по
                количеству итераций и без изменения стоимости договора, — до получения положительного заключения.
              </p>
              <div className="mt-12 grid sm:grid-cols-3 gap-8 pt-10 border-t border-white/12">
                {[
                  ['∞', 'итераций доработки'],
                  ['0 ₽', 'доплата за замечания'],
                  ['−0,5%/день', 'штраф за нашу просрочку'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="text-3xl md:text-4xl font-semibold tight">{v}</div>
                    <div className="mt-2 text-white/50 text-[15px]">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Что входит / что нет */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Границы"
            title="Что покрывается, а что нет"
            lead="Честные границы важнее красивой формулировки: если обещать всё, обещание ничего не стоит."
          />
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-4">
          <Reveal>
            <div className="h-full rounded-3xl border border-ink/10 bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold tight-1">Входит в гарантию</h3>
              </div>
              <ul className="mt-7 space-y-0">
                {covered.map((c) => (
                  <li key={c} className="flex items-start gap-3.5 py-4 border-b border-ink/[0.08] last:border-0">
                    <Check className="w-4 h-4 mt-1 shrink-0 text-ink/40" />
                    <span className="text-[15px] leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-3xl border border-ink/10 bg-ink/[0.03] p-8">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full border border-ink/20 text-ink/50 flex items-center justify-center">
                  <X className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold tight-1 text-ink/70">Не входит</h3>
              </div>
              <ul className="mt-7 space-y-0">
                {notCovered.map((c) => (
                  <li key={c} className="flex items-start gap-3.5 py-4 border-b border-ink/[0.08] last:border-0">
                    <X className="w-4 h-4 mt-1 shrink-0 text-ink/25" />
                    <span className="text-[15px] leading-relaxed text-ink/60">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] text-ink/45 leading-relaxed">
                Всё, что не входит, обсуждается заранее и оформляется дополнительным соглашением с отдельной ценой.
                Молча дописывать в счёт мы не умеем.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Как это обеспечивается */}
      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Reveal>
            <div className="relative rounded-[1.75rem] overflow-hidden min-h-[28rem] h-full bg-ink/5">
              <BackgroundVideo src={asset('media/plantroom.mp4')} poster={asset('media/plantroom.webp')} />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
                <h3 className="text-ink text-3xl md:text-4xl font-semibold tight-2 leading-tight">
                  Гарантия — это
                  <br />
                  не обещание,
                  <br />
                  а процесс
                </h3>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-8">
              {[
                [
                  'Чек-лист вместо памяти',
                  'Каждый раздел проверяется по списку требований, собранному из реальных замечаний экспертизы. Список пополняется после каждого проекта.',
                ],
                [
                  'Проверяет не автор',
                  'Нормоконтроль ведёт инженер, который не участвовал в разработке. Свой проект человек проверяет плохо — это не вопрос квалификации, а вопрос замыленного взгляда.',
                ],
                [
                  'Увязка на модели',
                  'Разделы собираются в одну BIM-модель, ошибки увязки находятся автоматически. Экспертиза не увидит пересечения воздуховода с балкой, потому что его не будет.',
                ],
                [
                  'Обоснования внутри тома',
                  'Расчёты и ссылки на нормы лежат в самой документации, а не в голове у ГИПа. Эксперту не нужно запрашивать пояснения — это и есть главный источник итераций.',
                ],
              ].map(([t, d], i) => (
                <div key={t} className="flex gap-6">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-ink/35 pt-1.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="text-xl font-semibold tight-1">{t}</h4>
                    <p className="mt-2.5 text-ink/60 text-[15px] leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <SectionHeading eyebrow="Вопросы" title="О гарантии" />
          </Reveal>
          <Reveal delay={100}>
            <Faq items={guaranteeFaq} />
          </Reveal>
        </div>
      </Section>

      <CtaSection
        source="Страница гарантии"
        eyebrow="Проверьте нас"
        title={
          <>
            Пришлите проект —
            <br />
            найдём, за что зацепится
            <br />
            экспертиза
          </>
        }
        lead="Экспресс-аудит: разбираем документацию, отдаём перечень рисков и оценку стоимости исправления. Бесплатно, если доработку заказываете у нас."
      />
    </>
  )
}
