import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { LeadForm } from '../components/LeadForm'
import { Reveal, Section } from '../components/ui'
import { company } from '../data/company'

export default function Contacts() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title={
          <>
            Давайте
            <br />
            посчитаем
          </>
        }
        lead="Пришлите планировки и пару слов о задаче — инженер проверит исходные данные и вернётся с расчётом в течение 24 рабочих часов."
        breadcrumbs={[{ label: 'Контакты' }]}
      />

      <Section className="!pt-4">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6">
          <Reveal>
            <div className="h-full rounded-[1.75rem] bg-graphite text-white p-8 md:p-10 flex flex-col justify-between blueprint-grid-dark">
              <div className="space-y-9">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">Телефон</div>
                  <a
                    href={company.phoneHref}
                    className="flex items-center gap-3 text-2xl md:text-3xl font-semibold tight-1 hover:text-white/70 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-white/40" />
                    {company.phone}
                  </a>
                  <p className="mt-3 text-white/40 text-[14px]">{company.workHours}</p>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">Почта</div>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 text-lg font-medium hover:text-white/70 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-white/40" />
                    {company.email}
                  </a>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">Мессенджеры</div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={company.telegram}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] font-medium hover:bg-white/10 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Telegram
                    </a>
                    <a
                      href={company.whatsapp}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[15px] font-medium hover:bg-white/10 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">Офис</div>
                  <div className="flex items-start gap-3 text-[15px] text-white/75">
                    <MapPin className="w-5 h-5 text-white/40 mt-0.5 shrink-0" />
                    <span>
                      {company.address}
                      <br />
                      <span className="text-white/45">{company.geo}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-white/40 text-[13px] leading-relaxed">
                  {company.legalName} · ИНН {company.inn}
                  <br />
                  {company.sro}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-[1.75rem] border border-ink/10 bg-white p-8 md:p-12">
              <h2 className="text-3xl md:text-[2.5rem] font-semibold tight-2 leading-tight">
                Оставьте заявку —
                <br />
                ответим за 24 часа
              </h2>
              <p className="mt-5 text-ink/60 leading-relaxed max-w-lg">
                Чем больше исходных данных приложите, тем точнее будет расчёт. Но начать можно и с одной строчки: «офис
                2 400 м², нужны ОВ и ЭОМ, сроки горят».
              </p>
              <div className="mt-9">
                <LeadForm source="Страница контактов" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
