import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import {
  BackgroundVideo,
  Container,
  Eyebrow,
  Marquee,
  PillButton,
  Reveal,
  Section,
  SectionHeading,
  Stat,
  TextLink,
} from '../components/ui'
import { Faq } from '../components/Faq'
import { CtaSection } from '../components/CtaSection'
import { asset } from '../lib/utils'
import { objectTypes, offers, process, stats, usp } from '../data/company'
import { services } from '../data/services'
import { projects } from '../data/projects'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Positioning />
      <GuaranteeBlock />
      <SectionsGrid />
      <Segments />
      <ProcessStrip />
      <Cases />
      <Offers />
      <FaqBlock />
      <CtaSection />
    </>
  )
}

/* ================================ HERO ================================ */

function Hero() {
  return (
    <section className="px-3 sm:px-4 pt-[76px] pb-3">
      <div
        className="relative w-full rounded-[1.75rem] overflow-hidden bg-ink/5"
        style={{ minHeight: 'min(calc(100vh - 88px), 920px)' }}
      >
        <BackgroundVideo src={asset('media/hero.mp4')} poster={asset('media/hero.webp')} />
        {/* Осветляем низ, чтобы текст читался поверх любого кадра */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/35 to-white/10" />

        <div className="relative z-10 flex flex-col justify-end h-full min-h-[inherit] p-6 sm:p-10 md:p-14">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-ink/[0.06] backdrop-blur-md border border-ink/10 pl-2.5 pr-4 py-1.5">
                <ShieldCheck className="w-4 h-4 text-ink" />
                <span className="text-[13px] font-medium text-ink/80">{usp.short}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 text-ink text-[2.6rem] sm:text-6xl md:text-[5rem] font-semibold leading-[0.98] tight">
                {usp.h1line1}
                <br />
                {usp.h1line2}
                <br />
                {usp.h1line3}
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 text-ink/70 text-base md:text-xl leading-relaxed max-w-xl">{usp.sub}</p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <PillButton to="/pricing" size="lg">
                  Рассчитать проект
                </PillButton>
                <PillButton to="/guarantee" variant="outline" size="lg" arrow={false}>
                  Как работает гарантия
                </PillButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <div className="mt-12 md:mt-16 pt-6 border-t border-ink/10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 shrink-0">
                  Объекты от 300 м²
                </span>
                <Marquee
                  items={objectTypes}
                  duration={45}
                  className="flex-1 min-w-0"
                  itemClassName="text-ink/45 text-[15px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ================================ ЦИФРЫ ================================ */

function StatsBar() {
  return (
    <Section className="!py-14 md:!py-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <Stat {...s} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ============================ ПОЗИЦИОНИРОВАНИЕ ============================ */

function Positioning() {
  return (
    <Section>
      <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start mb-14">
        <Reveal>
          <SectionHeading
            eyebrow="Почему это важно"
            title={
              <>
                Проект стоит 2%
                <br />
                бюджета стройки.
                <br />
                И определяет
                <br />
                остальные 98%.
              </>
            }
          />
          <div className="mt-9">
            <PillButton to="/services">Смотреть разделы</PillButton>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-ink/70 text-xl md:text-[1.7rem] leading-[1.45] tight-1">
            Ошибка в разделе вентиляции всплывает не на бумаге, а на площадке — когда оборудование уже куплено, а
            подрядчик стоит. Мы устраняем этот риск до подачи документов: отдельный инженер проверяет проект по чек-листу
            требований экспертизы, а BIM-модель показывает пересечения сетей раньше, чем их найдёт монтажник.
          </p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Reveal className="lg:col-span-2">
          <article
            className="rounded-3xl overflow-hidden p-7 min-h-[22rem] flex flex-col justify-between relative"
            style={{
              backgroundImage: `url(${asset('media/bim.webp')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/70 to-transparent" />
            <h3 className="relative text-ink text-2xl md:text-[1.75rem] font-semibold leading-snug tight-1 max-w-xs">
              Ошибки видно до стройки
            </h3>
            <p className="relative text-ink/70 text-[15px] max-w-xs">
              Все инженерные разделы собираются в одну модель. Пересечения воздуховодов, лотков и труб снимаются в
              проекте, а не переделками на объекте.
            </p>
          </article>
        </Reveal>

        <Reveal delay={100}>
          <article className="rounded-3xl bg-graphite p-7 min-h-[22rem] flex flex-col justify-between blueprint-grid-dark">
            <h3 className="text-white text-2xl font-semibold leading-snug tight-1">
              Двойной
              <br />
              нормоконтроль
            </h3>
            <p className="text-white/55 text-[15px]">
              Проект проверяет инженер, который его не разрабатывал. Именно поэтому мы можем брать риск экспертизы на
              себя.
            </p>
          </article>
        </Reveal>

        <Reveal delay={200}>
          <article className="rounded-3xl bg-graphite p-7 min-h-[22rem] flex flex-col justify-between blueprint-grid-dark">
            <h3 className="text-white text-2xl font-semibold leading-snug tight-1">
              Цена
              <br />
              не поедет
            </h3>
            <p className="text-white/55 text-[15px]">
              Стоимость фиксируется в договоре. Пересчёт возможен только если меняется техническое задание — и только по
              вашему согласованию.
            </p>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}

/* ============================== ГАРАНТИЯ ============================== */

function GuaranteeBlock() {
  const points = [
    {
      n: '01',
      t: 'Неограниченное число итераций',
      d: 'Сколько бы замечаний ни выставила экспертиза — снимаем все, без счёта за доработку.',
    },
    {
      n: '02',
      t: 'До положительного заключения',
      d: 'Обязательство закрывается не сдачей документации, а фактом получения заключения.',
    },
    {
      n: '03',
      t: 'Штраф за просрочку',
      d: 'Каждый день задержки по нашей вине уменьшает стоимость раздела на 0,5%, максимум 10%. График согласуется с вами до подписания.',
    },
    {
      n: '04',
      t: 'Одно исключение',
      d: 'Изменение технического задания после старта — оформляется допсоглашением и обсуждается заранее.',
    },
  ]

  return (
    <section className="px-5 sm:px-6 py-10">
      <Container>
        <Reveal>
          <div className="rounded-[2rem] bg-ink text-white overflow-hidden">
            <div className="p-7 sm:p-12 md:p-16">
              <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20">
                <div>
                  <Eyebrow dark>Ключевой оффер</Eyebrow>
                  <h2 className="mt-6 text-[2.3rem] sm:text-5xl md:text-[3.75rem] font-semibold leading-[1.02] tight">
                    Экспертиза —
                    <br />
                    наша зона
                    <br />
                    ответственности
                  </h2>
                  <p className="mt-8 text-white/60 text-lg leading-relaxed max-w-lg">
                    Рынок продаёт «полный цикл» и «опыт с 2010 года». Мы продаём результат: замечания экспертизы по нашим
                    разделам устраняются за наш счёт, без ограничения по количеству итераций, пока не будет положительного
                    заключения.
                  </p>
                  <div className="mt-10">
                    <PillButton to="/guarantee" variant="light" size="lg">
                      Условия гарантии
                    </PillButton>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-y-9 gap-x-8 self-center">
                  {points.map((p) => (
                    <div key={p.n}>
                      <div className="font-mono text-[11px] tracking-[0.2em] text-white/30">{p.n}</div>
                      <h3 className="mt-3 text-lg font-semibold tight-1">{p.t}</h3>
                      <p className="mt-2 text-white/50 text-[15px] leading-relaxed">{p.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ============================== РАЗДЕЛЫ ============================== */

function SectionsGrid() {
  return (
    <Section id="services">
      <Reveal>
        <SectionHeading
          eyebrow="Что проектируем"
          title={
            <>
              Разделы, которые
              <br />
              закрывают объект целиком
            </>
          }
          lead="Ведём все инженерные разделы внутри одной команды. Это значит, что задания смежникам не теряются, а увязка систем не превращается в переписку между тремя подрядчиками."
        />
      </Reveal>

      <div className="mt-14 border-t border-ink/10">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={Math.min(i * 50, 250)}>
            <Link
              to={`/services/${s.slug}`}
              className="group grid md:grid-cols-[7rem_1fr_auto] items-baseline gap-x-8 gap-y-2 py-7 border-b border-ink/10 hover:bg-ink/[0.02] transition-colors duration-200 px-2 -mx-2"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40 pt-1">{s.code}</span>
              <span className="min-w-0">
                <span className="block text-2xl md:text-[2rem] font-semibold tight-2 leading-tight group-hover:translate-x-1 transition-transform duration-300">
                  {s.title}
                </span>
                <span className="block mt-2 text-ink/55 text-[15px] leading-relaxed max-w-2xl">{s.short}</span>
              </span>
              <span className="flex items-center gap-5 shrink-0 pt-1">
                <span className="hidden lg:block font-mono text-[11px] text-ink/35 whitespace-nowrap">
                  от {s.priceFrom} ₽/м²
                </span>
                <span className="w-10 h-10 rounded-full bg-ink/[0.06] group-hover:bg-ink group-hover:text-white flex items-center justify-center transition-colors duration-200">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ============================== СЕГМЕНТЫ ============================== */

function Segments() {
  return (
    <Section>
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Reveal className="md:pr-12 md:pt-2">
          <SectionHeading
            eyebrow="Где мы сильны"
            title={
              <>
                Объекты
                <br />
                от 300 м²
              </>
            }
            lead="Наш процесс — ГИП на проекте, отдельный нормоконтроль, BIM — окупается там, где цена ошибки измеряется миллионами. На объектах меньше 300 м² вы переплатите за этот процесс, и мы честно об этом говорим."
          />
          <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {[
              ['Офисы и БЦ', 'Многоарендная нарезка, поэтапный ввод, требования управляющей компании'],
              ['Склады и логистика', 'Высотное хранение, АУПТ под требования страховщика, дымоудаление'],
              ['Медицина и лаборатории', 'Классы чистоты, независимые контуры, жёсткий СанПиН'],
              ['Производство', 'Технологические выделения, местные отсосы, утилизация тепла'],
              ['Ритейл и HoReCa', 'Жироуловители, отдельные системы для кухонь, поэтапный ввод под аренду'],
              ['ЦОД и серверные', 'Резервирование N+1 и 2N, газовое пожаротушение, мониторинг'],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="text-[17px] font-semibold tight-1">{t}</h3>
                <p className="mt-1.5 text-ink/55 text-[14px] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative rounded-[1.75rem] overflow-hidden min-h-[34rem] md:min-h-[45rem] bg-ink/5">
            <BackgroundVideo src={asset('media/office.mp4')} poster={asset('media/office.webp')} />
            <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/20 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
              <h3 className="text-ink text-3xl md:text-[2.75rem] font-semibold leading-tight tight-2">
                Реконструкция
                <br />
                без остановки
              </h3>
              <p className="mt-5 text-ink/70 text-[15px] md:text-base max-w-md leading-relaxed">
                Отдельный сценарий, в котором мы работаем чаще всего: здание продолжает работать, а инженерные системы
                меняются поочерёдно. Разбиваем проект на очереди с временными схемами, чтобы подрядчик не простаивал, а
                арендаторы не съехали.
              </p>
              <div className="mt-8">
                <TextLink to="/projects/hotel-reconstruction">Смотреть кейс</TextLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* ============================== ПРОЦЕСС ============================== */

function ProcessStrip() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="Как устроена работа"
          title={
            <>
              Семь этапов,
              <br />
              на каждом — результат
            </>
          }
          lead="Вы всегда знаете, на каком шаге находится проект и что получите в конце шага. Никаких «мы работаем, ждите»."
        />
      </Reveal>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {process.map((p, i) => (
          <Reveal key={p.step} delay={Math.min(i * 70, 350)}>
            <div className="border-t border-ink pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-ink/40">{p.step}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tight-1 leading-snug">{p.title}</h3>
              <p className="mt-3 text-ink/55 text-[14px] leading-relaxed">{p.body}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-ink/75">
                <ArrowRight className="w-3.5 h-3.5" />
                {p.deliverable}
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal delay={400}>
          <div className="border-t border-ink/15 pt-5 h-full flex flex-col justify-between">
            <p className="text-ink/55 text-[14px] leading-relaxed">
              Полное описание процесса, состав документации на каждом этапе и то, что требуется от вас.
            </p>
            <div className="mt-6">
              <PillButton to="/process" variant="outline" size="sm">
                Подробно
              </PillButton>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* =============================== КЕЙСЫ =============================== */

function Cases() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <Reveal>
          <SectionHeading eyebrow="Кейсы" title="Что получилось" />
        </Reveal>
        <Reveal delay={100}>
          <PillButton to="/projects" variant="outline">
            Все объекты
          </PillButton>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.slice(0, 3).map((p, i) => (
          <Reveal key={p.slug} delay={i * 100}>
            <Link to={`/projects/${p.slug}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-ink/5">
                <img
                  src={asset(`media/${p.image}`)}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                  {p.segment}
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl md:text-2xl font-semibold tight-2 leading-tight">{p.title}</h3>
                <span className="font-mono text-[11px] text-ink/40 shrink-0">{p.area}</span>
              </div>
              <p className="mt-2 text-ink/55 text-[15px]">
                {p.city} · {p.year} · {p.sections.join(', ')}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {p.results.slice(0, 2).map((r) => (
                  <span key={r.label} className="text-[13px]">
                    <span className="font-semibold">{r.value}</span>
                    <span className="text-ink/45"> — {r.label}</span>
                  </span>
                ))}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* =============================== ОФФЕРЫ =============================== */

function Offers() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="Условия"
          title={
            <>
              Мы берём на себя
              <br />
              часть ваших рисков
            </>
          }
          lead="Не «индивидуальный подход», а конкретные обязательства, которые попадают в договор."
        />
      </Reveal>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {offers.map((o, i) => (
          <Reveal key={o.id} delay={Math.min(i * 70, 350)}>
            <article className="h-full rounded-2xl border border-ink/10 bg-white p-7 flex flex-col hover:border-ink/30 transition-colors duration-300">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">{o.tag}</span>
              <h3 className="mt-4 text-[1.4rem] font-semibold tight-1 leading-snug">{o.title}</h3>
              <p className="mt-3.5 text-ink/55 text-[15px] leading-relaxed flex-1">{o.body}</p>
              <div className="mt-6 pt-5 border-t border-ink/10 font-mono text-[12px] tracking-wide text-ink/70">
                {o.metric}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ================================ FAQ ================================ */

function FaqBlock() {
  return (
    <Section>
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
        <Reveal>
          <SectionHeading eyebrow="Вопросы" title={<>Что обычно спрашивают до договора</>} />
        </Reveal>
        <Reveal delay={100}>
          <Faq />
        </Reveal>
      </div>
    </Section>
  )
}
