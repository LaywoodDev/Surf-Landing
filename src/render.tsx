import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { ContentProvider, type ContentState } from './context/ContentContext'
import { LangProvider } from './context/LangContext'
import { articleLanguage, isoDate, json, pages, pageUrl } from './seo'

export function blogUrls(posts: ContentState['posts']) {
  return [...new Set([pageUrl('/blog'), pageUrl('/blog', 'en'),
    ...posts.filter(p => /^[\p{L}\p{N}_-]+$/u.test(p.slug))
      .map(p => pageUrl(`/blog/${p.slug}`, articleLanguage(p)))])]
}

function xml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function feed(path: string, { posts, events }: ContentState) {
  const declaration = '<?xml version="1.0" encoding="UTF-8"?>\n'
  const articles = posts.map(post => ({ post, url: pageUrl(`/blog/${post.slug}`, articleLanguage(post)) }))
  if (path === '/rss.xml') {
    const items = articles.map(({ post, url }) => {
      const date = isoDate(post.date)
      return `<item><title>${xml(post.title)}</title><link>${xml(url)}</link><guid>${xml(url)}</guid>` +
        `<description>${xml(post.excerpt)}</description>${date ? `<pubDate>${new Date(date).toUTCString()}</pubDate>` : ''}</item>`
    })
    return declaration + `<rss version="2.0"><channel><title>Surf</title><link>${pageUrl('/blog')}</link><description>Блог Surf</description>${items.join('\n')}</channel></rss>`
  }
  const urls = Object.keys(pages).filter(p => p !== '/events' || events.length)
    .flatMap(p => [pageUrl(p), pageUrl(p, 'en')]).concat(articles.map(a => a.url))
  return declaration + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(url => `<url><loc>${xml(url)}</loc></url>`).join('\n') + '</urlset>'
}

export async function render(template: string, path: string, content: ContentState) {
  const english = /^\/en(?:\/|$)/.test(path)
  const route = english ? path.slice(3) || '/' : path
  const lang = english ? 'en' : 'ru'
  const found = Object.hasOwn(pages, route) || content.posts.some(p => `/blog/${p.slug}` === route)
  const { prelude } = await prerender(<div id="root">
    <StaticRouter location={path} basename={english ? '/en' : '/'}>
      <LangProvider lang={lang}><ContentProvider initial={content}><App /></ContentProvider></LangProvider>
    </StaticRouter>
  </div>)
  const markup = await new Response(prelude).text()
  // React 19 puts the route's metadata and preload links before the root.
  const start = markup.indexOf('<div id="root">')
  const html = template.replace('lang="en"', `lang="${lang}"`)
    .replace('</head>', () => markup.slice(0, start) + '</head>')
    .replace('<div id="root"></div>', () => markup.slice(start) +
      `<script id="content-state" type="application/json">${json(content)}</script>`)
  return { status: found ? 200 : 404, html }
}
