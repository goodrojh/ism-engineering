import { Container, PillButton } from '../components/ui'

export default function NotFound() {
  return (
    <section className="px-5 sm:px-6 pt-[140px] pb-28 blueprint-grid min-h-[70vh] flex items-center">
      <Container>
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">Ошибка 404</div>
          <h1 className="mt-6 text-[3rem] md:text-[5rem] font-semibold leading-[0.98] tight">
            Такой страницы
            <br />
            в проекте нет
          </h1>
          <p className="mt-7 text-ink/60 text-lg leading-relaxed">
            Похоже, раздел переехал или ссылка набрана с опечаткой. Вернитесь на главную или посмотрите, что мы
            проектируем.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillButton to="/">На главную</PillButton>
            <PillButton to="/services" variant="outline" arrow={false}>
              Разделы проектирования
            </PillButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
