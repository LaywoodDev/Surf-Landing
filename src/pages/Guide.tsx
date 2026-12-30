import { Link } from 'react-router-dom'
import { useLang, useT } from '../context/LangContext'
import { guides } from '../guides'

export function Guide({ path }: { path: string }) {
  const { lang } = useLang()
  const t = useT()
  const guide = guides[path][lang]
  return <main className="legal-page">
    <article className="legal-article guide">
      <h1 className="legal-title">{guide.title}</h1>
      <p>{guide.intro}</p>
      <Link to="/download">{t('Open Surf or download for Android', 'Открыть Surf или скачать для Android')}</Link>
      {guide.sections.map(([title, text]) => <section key={title}>
        <h2>{title}</h2><p>{text}</p>
      </section>)}
      <section>
        <h2>{t('Frequently asked questions', 'Частые вопросы')}</h2>
        {guide.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <nav aria-label={t('Related guides', 'По теме')}>
        <Link to="/#plans">{t('Compare Surf plans', 'Сравнить тарифы Surf')}</Link>
        {Object.entries(guides).filter(([url]) => url !== path).map(([url, g]) =>
          <Link key={url} to={url}>{g[lang].title}</Link>)}
      </nav>
    </article>
  </main>
}
