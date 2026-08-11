import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Reveal, Section, SectionHeading } from '../components/ui'
import { process } from '../data/company'

const needFromClient = [
  ['Архитектурные планировки', 'DWG или PDF с размерами, экспликацией и высотами'],
  ['Технические условия', 'На электроснабжение, водоснабжение, теплоснабжение — если уже получены'],
  ['Задание на проектирование', 'Если его нет, составим вместе на первой встрече — это бесплатно'],
  ['Технологическое задание', 'Для производств, кухонь, медицины: оборудование, мощности, режимы'],
  ['Данные по существующим системам', 'Для реконструкции: исполнительная документация или доступ на обследование'],
  ['Контакт ответственного', 'Один человек, который принимает решения по проекту с вашей стороны'],
]

export default function Process() {
  return (
    <>
      <PageHero
        eyebrow="Процесс"
        title={
          <>
            Как устроена
            <br />
            работа
          </>
        }
        lead="Семь этапов, у каждого — срок и осязаемый результат. Вы в любой момент знаете, на каком шаге проект, что уже готово и что нужно от вас."
        breadcrumbs={[{ label: 'Процесс' }]}
      />

      <Section className="!pt-4">
        <div className="border-t border-ink">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={Math.min(i * 60, 300)}>
              <div className="grid md:grid-cols-[6rem_1fr_1fr] gap-x-10 gap-y-4 py-10 md:py-14 border-b border-ink/12">
                <div>
                  <div className="text-4xl md:text-5xl font-semibold tight text-ink/15">{p.step}</div>
                </div>

                <div>
                  <h2 className="text-2xl md:text-[2.1rem] font-semibold tight-2 leading-tight">{p.title}</h2>
                  <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">{p.duration}</div>
                </div>

                <div>
                  <p className="text-ink/60 text-[15px] md:text-base leading-relaxed">{p.body}</p>
                  <div className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-ink/[0.05] px-4 py-2 text-[13px] font-medium">
                    <ArrowRight className="w-3.5 h-3.5 text-ink/45" />
                    {p.deliverable}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Что нужно от вас"
              title={
                <>
                  Шесть вещей —
                  <br />и мы стартуем
                </>
              }
              lead="Если чего-то не хватает, это не повод откладывать разговор: часть исходных данных мы можем собрать сами, часть — заменить допущениями и уточнить по ходу."
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-ink/12">
              {needFromClient.map(([t, d], i) => (
                <div key={t} className="flex gap-6 py-6 border-b border-ink/12">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-ink/35 pt-1 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tight-1">{t}</h3>
                    <p className="mt-1.5 text-ink/55 text-[15px] leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <div className="rounded-[2rem] bg-graphite text-white p-8 md:p-14 blueprint-grid-dark">
            <SectionHeading
              dark
              eyebrow="Формат передачи"
              title="Что вы получаете на выходе"
              lead="Всё передаётся вам в собственность. Вы не привязаны к нам на этапе монтажа, изменений и последующей эксплуатации."
            />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                ['PDF', 'Подписанные и проштампованные тома по разделам'],
                ['DWG / RVT', 'Исходники чертежей и BIM-модель'],
                ['XLS', 'Спецификации оборудования и материалов под закупку'],
                ['IFC', 'Открытая модель для эксплуатации и смежников'],
              ].map(([t, d]) => (
                <div key={t}>
                  <div className="font-mono text-sm tracking-[0.16em] text-white">{t}</div>
                  <p className="mt-3 text-white/50 text-[14px] leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaSection source="Страница процесса" />
    </>
  )
}
