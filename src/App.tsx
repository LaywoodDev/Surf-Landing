import './App.css'
import './components/Header.css'
import './components/Hero.css'
import './components/PhoneShowcase.css'
import './components/ProductGallery.css'
import './components/Plans.css'
import './components/About.css'
import './components/Blog.css'
import './components/Events.css'
import './components/Opus.css'
import './components/Cli.css'
import './components/Download.css'
import './components/Legal.css'
import './components/Docs.css'
import './components/Admin.css'
import './components/Footer.css'

import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useLang } from './context/LangContext'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Events } from './pages/Events'
import { Opus } from './pages/Opus'
import { Cli } from './pages/Cli'
import { Download } from './pages/Download'
import { UserAgreement } from './pages/UserAgreement'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { Contacts } from './pages/Contacts'
import { AdminGate } from './pages/admin/AdminGate'
import { Admin } from './pages/admin/Admin'

import { Metadata } from './Metadata'
import { guides } from './guides'
import { Guide } from './pages/Guide'

const Docs = lazy(() =>
  import('./pages/Docs').then((m) => ({ default: m.Docs }))
)

// Формы тащат за собой TipTap (~700 КБ) — грузим их только при входе в админку
const AdminPostForm = lazy(() =>
  import('./pages/admin/AdminPostForm').then((m) => ({ default: m.AdminPostForm }))
)
const AdminEventForm = lazy(() =>
  import('./pages/admin/AdminEventForm').then((m) => ({ default: m.AdminEventForm }))
)
const AdminDocsAssistant = lazy(() =>
  import('./pages/admin/AdminDocsAssistant').then((m) => ({ default: m.AdminDocsAssistant }))
)

function App() {
  const location = useLocation()
  const { lang } = useLang()
  // Элементы, уже показанные через reveal, должны оставаться видимыми
  // после ре-рендера (например, смены языка, которая сносит
  // вручную добавленный класс `is-visible`).
  const revealedRef = useRef<WeakSet<Element>>(new WeakSet())

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const timer = setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
      return () => clearTimeout(timer)
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => {
        el.classList.add('is-visible')
        revealedRef.current.add(el)
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealedRef.current.add(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => {
      // Уже показан ранее — сразу возвращаем класс, снесённый ре-рендером
      if (revealedRef.current.has(el)) {
        el.classList.add('is-visible')
        return
      }
      // Элемент уже во вьюпорте (типично для смены языка в подвале) —
      // показываем синхронно, без ожидания колбэка observer
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
        el.classList.add('is-visible')
        revealedRef.current.add(el)
        return
      }
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [location.pathname, lang])

  return (
    <>
      <Metadata />
      <Header />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {Object.keys(guides).map(path => <Route key={path} path={path} element={<Guide path={path} />} />)}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/events" element={<Events />} />
          <Route path="/opus" element={<Opus />} />
          <Route path="/cli" element={<Cli />} />
          <Route path="/download" element={<Download />} />
          <Route path="/agreement" element={<UserAgreement />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="*" element={<main className="legal-page"><h1>404 — {lang === 'ru' ? 'Страница не найдена' : 'Page not found'}</h1></main>} />
          <Route element={<AdminGate />}>
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/blog/new" element={<AdminPostForm />} />
            <Route path="/admin/blog/:slug/edit" element={<AdminPostForm />} />
            <Route path="/admin/events/new" element={<AdminEventForm />} />
            <Route path="/admin/events/:id/edit" element={<AdminEventForm />} />
            <Route path="/admin/docs/new" element={<AdminDocsAssistant />} />
          </Route>
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App
