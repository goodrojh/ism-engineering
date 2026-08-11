import { PageHero } from '../components/PageHero'
import { Calculator } from '../components/Calculator'
import { Faq } from '../components/Faq'
import { Reveal, Section, SectionHeading } from '../components/ui'
import { services } from '../data/services'

const pricingFaq = [
  {
    q: 'От чего зависит итоговая цена?',
    a: 'От четырёх вещей: площадь и назначение объекта, состав разделов, стадия (П, Р или обе) и срок. Медицина, лаборатории и дата-центры дороже офисов из-за плотности требований; склады дешевле. Комплект разделов всегда дешевле, чем сумма тех же разделов по отдельности.',
  },
  {
    q: 'Почему указана вилка, а не точная цифра?',
    a: 'Потому что честная точная цифра появляется только после планировок. Два объекта одинаковой площади могут отличаться по трудоёмкости вдвое: например, открытый офис и то же здание под нарезку на двадцать арендаторов. Вилка на сайте показывает реальный диапазон, а не заниженный якорь.',
  },
  {
    q: 'Как происходит оплата?',
    a: 'Стандартно тремя этапами: аванс при старте, платёж после согласования принципиальных решений, остаток при передаче документации. Для длинных проектов разбиваем помесячно. Сопровождение экспертизы отдельно не оплачивается — оно уже в цене.',
  },
  {
    q: 'Есть ли скидки?',
    a: 'Не «скидки», а понижающие коэффициенты, которые считаются автоматически: за площадь (от 1 500, 5 000 и 15 000 м²) и за комплект (от трёх и от пяти разделов). Оба применяются одновременно. Дополнительно снижаем цену, если работаем с вами на серии однотипных объектов.',
  },
]

export default function Pricing() {
  const priced = services.filter((s) => s.priceFrom > 0)

  return (
    <>
      <PageHero
        eyebrow="Цены"
        title={
          <>
            Посчитайте
            <br />
            прямо здесь
          </>
        }
        lead="Калькулятор считает по тем же ставкам, по которым мы готовим коммерческие предложения. Это не «оставьте заявку и узнайте цену» — цифра появляется сразу."
        breadcrumbs={[{ label: 'Цены' }]}
      />

      <Section className="!pt-4">
        <Calculator />
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <SectionHeading
            eyebrow="Ставки"
            title="Базовые ставки по разделам"
            lead="Указан диапазон для стадии П без учёта коэффициентов по типу объекта и площади — калькулятор выше учитывает их автоматически."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse">
              <thead>
                <tr className="border-y border-ink">
                  <th className="text-left py-4 pr-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 font-normal">
                    Раздел
                  </th>
                  <th className="text-left py-4 pr-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 font-normal">
                    Что входит
                  </th>
                  <th className="text-right py-4 pr-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 font-normal whitespace-nowrap">
                    ₽ / м²
                  </th>
                  <th className="text-right py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 font-normal whitespace-nowrap">
                    Срок
                  </th>
                </tr>
              </thead>
              <tbody>
                {priced.map((s) => (
                  <tr key={s.slug} className="border-b border-ink/10">
                    <td className="py-5 pr-6 align-top">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-ink/40">{s.code}</div>
                      <div className="mt-1 font-semibold text-[15px] leading-snug max-w-[14rem]">{s.title}</div>
                    </td>
                    <td className="py-5 pr-6 align-top text-ink/55 text-[14px] leading-relaxed max-w-md">{s.short}</td>
                    <td className="py-5 pr-6 align-top text-right whitespace-nowrap font-semibold tabular-nums">
                      {s.priceFrom}–{s.priceTo}
                    </td>
                    <td className="py-5 align-top text-right whitespace-nowrap text-ink/55 text-[14px]">{s.term}</td>
                  </tr>
                ))}
                <tr className="border-b border-ink/10">
                  <td className="py-5 pr-6 align-top">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-ink/40">НСС</div>
                    <div className="mt-1 font-semibold text-[15px]">Наружные сети</div>
                  </td>
                  <td className="py-5 pr-6 align-top text-ink/55 text-[14px]">
                    Считается по протяжённости трасс и количеству согласований
                  </td>
                  <td className="py-5 pr-6 align-top text-right text-ink/55 text-[14px] whitespace-nowrap">
                    индивидуально
                  </td>
                  <td className="py-5 align-top text-right text-ink/55 text-[14px] whitespace-nowrap">от 15 дней</td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 align-top">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-ink/40">Аудит</div>
                    <div className="mt-1 font-semibold text-[15px]">Экспресс-аудит проекта</div>
                  </td>
                  <td className="py-5 pr-6 align-top text-ink/55 text-[14px]">
                    Перечень рисков экспертизы и оценка стоимости доработки
                  </td>
                  <td className="py-5 pr-6 align-top text-right font-semibold whitespace-nowrap">0 ₽*</td>
                  <td className="py-5 align-top text-right text-ink/55 text-[14px] whitespace-nowrap">3–5 дней</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="mt-6 text-[13px] text-ink/45 max-w-3xl leading-relaxed">
            * Экспресс-аудит бесплатен при последующем заказе доработки или проектирования. Ставки приведены для стадии П
            и объектов от 300 м². Информация на странице носит справочный характер и не является публичной офертой.
          </p>
        </Reveal>
      </Section>

      <Section className="!pt-0">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <SectionHeading eyebrow="Вопросы" title="О стоимости" />
          </Reveal>
          <Reveal delay={100}>
            <Faq items={pricingFaq} />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
