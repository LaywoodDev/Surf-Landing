import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import renderer from '../dist-ssr/render.cjs'
const { feed, render } = renderer

const template = readFileSync(new URL('../dist-ssr/index.html', import.meta.url), 'utf8')
const post = {
  slug: 'test', title: 'Новости & Surf', excerpt: '</script><b>текст</b>',
  date: '4 Oct 2026', content: ['Текст новой статьи'], tag: 'Surf', cover: '/blog/surf-pro.jpg',
}
const content = { posts: [post], events: [], docs: { ru: [], en: [] } }

test('IndexNow includes only blog lists and distinct public article URLs', () => {
  const updated = { ...post, title: 'News', excerpt: 'Surf', slug: 'news' }
  assert.deepEqual(renderer.blogUrls([post, updated, post, { ...post, slug: '../admin' }]),
    ['/blog', '/en/blog', '/blog/test', '/en/blog/news'].map(p => `https://about.surf-app.xyz${p}`))
})

test('every sitemap URL has a server-rendered heading and self-canonical', async () => {
  const sitemap = feed('/sitemap.xml', content)
  assert.doesNotMatch(sitemap, /\/admin|\/events|\/en\/blog\/test/)
  assert.match(sitemap, /\/blog\/test</)
  assert.match(sitemap, /\/en\/docs</)
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const { status, html } = await render(template, new URL(url).pathname, content)
    assert.equal(status, 200, url)
    const [head, body] = html.split('</head>')
    assert.ok(head.includes(`rel="canonical" href="${url}"`), url)
    assert.match(head, /<title>.+<\/title>/)
    assert.match(head, /name="description"/)
    assert.match(body, /<h1[ >]/)
    assert.doesNotMatch(body, /<\/script><b>/)
    assert.equal(JSON.parse(body.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1]).url, url)
  }
})

test('CMS edits are reflected without rebuilding and unknown pages are 404', async () => {
  const article = await render(template, '/blog/test', content)
  assert.match(article.html, /<article[^]*Текст новой статьи[^]*<\/article>/)
  assert.match(feed('/rss.xml', content), /Новости &amp; Surf/)
  for (const path of ['/blog/test', '/missing']) {
    const result = await render(template, path, { ...content, posts: [] })
    assert.equal(result.status, 404)
    assert.match(result.html, /content="noindex"/)
  }
})
