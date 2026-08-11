import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Wordmark } from './Logo'
import { MessengerLinks } from './Messengers'
import { Container } from './ui'
import { company, nav } from '../data/company'
import { services } from '../data/services'

export function Footer() {
  return (
    <footer className="bg-graphite text-white px-5 sm:px-6 pt-20 pb-10 blueprint-grid-dark">
      <Container>
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-12 lg:gap-8">
          <div>
            <Wordmark mono iconClass="h-11" textClass="h-[1.15rem]" className="text-white" />
            <p className="mt-6 text-white/50 leading-relaxed max-w-xs">
              {company.tagline}. {company.geo}.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/30">{company.sro}</p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 mb-5">Разделы</div>
            <ul className="space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-white/65 hover:text-white transition-colors text-[15px]">
                    {s.code}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 mb-5">Компания</div>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/65 hover:text-white transition-colors text-[15px]">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contacts" className="text-white/65 hover:text-white transition-colors text-[15px]">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 mb-5">Связаться</div>
            <ul className="space-y-4">
              <li>
                <a href={company.phoneHref} className="flex items-center gap-3 text-white hover:text-white/70 transition-colors text-lg font-medium">
                  <Phone className="w-4 h-4 text-white/40" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-white/65 hover:text-white transition-colors text-[15px]">
                  <Mail className="w-4 h-4 text-white/40" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/65 text-[15px]">
                <MapPin className="w-4 h-4 text-white/40 mt-1 shrink-0" />
                <span>
                  {company.address}
                  <br />
                  <span className="text-white/40">{company.workHours}</span>
                </span>
              </li>
              <li>
                <MessengerLinks className="pt-1" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-white/35 text-sm">
          <span>
            © {new Date().getFullYear()} {company.legalName} · ИНН {company.inn} · ОГРН {company.ogrn}
          </span>
          <span>
            Информация на сайте не является публичной офертой. Стоимость определяется после согласования технического
            задания.
          </span>
        </div>
      </Container>
    </footer>
  )
}
