import { useLocation } from 'react-router-dom'
import { guides } from './guides'
import { useContent } from './context/ContentContext'
import { useLang } from './context/LangContext'
import { RUSTORE_URL, WEB_APP_URL } from './pages/Download'
import { articleLanguage, isoDate, json, origin, pages, pageUrl } from './seo'

export function Metadata() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  const { posts, events } = useContent()
  const path = pathname.replace(/\/+$/, '') || '/'
  const post = posts.find(p => `/blog/${p.slug}` === path)
  const page = pages[path]
  if (!page && !post) return <><title>Surf</title><meta name="robots" content="noindex" /></>
  const offset = lang === 'ru' ? 0 : 2
  const title = post ? `${post.title} — Surf` : page[offset]
  const description = post?.excerpt ?? page[offset + 1]
  // The CMS stores one article body, even when the navigation is translated.
  const language = post ? articleLanguage(post) : lang
  const url = pageUrl(path, language)
  const image = post && /^\/(?!\/)/.test(post.cover) ? origin + post.cover : origin + '/surf-preview.jpg'
  const publisher = { '@type': 'Organization', name: 'Surf', url: origin, logo: origin + '/Logo.svg',
    sameAs: ['https://t.me/AppSurf', 'https://www.tiktok.com/@app.surf', 'https://www.instagram.com/message.surf/'] }
  const guide = guides[path]?.[lang]
  const entity = guide ? {
    '@type': 'Article', headline: guide.title, author: publisher,
    hasPart: guide.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  } : post ? {
    '@type': 'BlogPosting', headline: post.title, datePublished: isoDate(post.date), author: publisher,
  } : path === '/' || path === '/download' ? {
    '@type': 'SoftwareApplication', name: 'Surf', applicationCategory: 'CommunicationApplication',
    operatingSystem: 'Android, Web', downloadUrl: RUSTORE_URL, installUrl: WEB_APP_URL,
  } : { '@type': path === '/blog' ? 'Blog' : 'WebPage', name: title }
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    {path === '/events' && !events.length && <meta name="robots" content="noindex" />}
    <link rel="canonical" href={url} />
    {!post && ['ru','en','x-default'].map(code => <link key={code} rel="alternate" hrefLang={code} href={pageUrl(path, code)} />)}
    <meta property="og:site_name" content="Surf" />
    <meta property="og:locale" content={language === 'ru' ? 'ru_RU' : 'en_US'} />
    <meta property="og:type" content={post ? 'article' : 'website'} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: json({
      '@context': 'https://schema.org', ...entity, description, url, image, publisher, inLanguage: language,
    })}} />
  </>
}
