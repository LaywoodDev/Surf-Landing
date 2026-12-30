import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ContentProvider } from './context/ContentContext.tsx'
import { LangProvider } from './context/LangContext.tsx'

const root = document.getElementById('root')!
const state = document.getElementById('content-state')?.textContent
const english = /^\/en(?:\/|$)/.test(location.pathname)
const app = (
  <StrictMode>
    <BrowserRouter basename={english ? '/en' : '/'}>
      <LangProvider lang={english ? 'en' : 'ru'}>
        <ContentProvider initial={state ? JSON.parse(state) : undefined}>
          <App />
        </ContentProvider>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>
)
if (state) hydrateRoot(root, app)
else createRoot(root).render(app)
