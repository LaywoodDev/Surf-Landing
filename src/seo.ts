import type { Post } from './data/posts'
import { guides } from './guides'

export function articleLanguage(post: Post) {
  return /[а-яё]/i.test(post.title + post.excerpt) ? 'ru' : 'en'
}

export const origin = 'https://about.surf-app.xyz'
export const pages: Record<string, [string, string, string, string]> = {
  '/': ['Surf — мессенджер со встроенным ИИ Opus', 'Общайтесь в чатах и каналах, звоните и отправляйте файлы. Попросите Opus поставить напоминание или написать сообщение. Surf доступен на Android и в браузере.',
    'Surf Messenger with Opus AI', 'Chat, make calls and share files on Android or in your browser. Ask Opus to set reminders and send messages.'],
  '/download': ['Скачать Surf на Android или открыть в браузере', 'Установите мессенджер Surf из RuStore или откройте веб-версию на телефоне и компьютере.',
    'Download Surf for Android or open Surf Web', 'Install Surf Messenger from RuStore or open the web app on your phone or computer.'],
  '/opus': ['Opus — ИИ-помощник в мессенджере Surf', 'Узнайте, как задать вопрос Opus, поставить напоминание и отправить сообщение от своего имени в Surf.',
    'Opus AI assistant in Surf Messenger', 'Ask Opus questions, set reminders and send messages on your behalf in Surf.'],
  '/cli': ['Surf CLI — ИИ и агент для кода в терминале', 'Установка Surf CLI, вход через аккаунт Surf, выбор модели и работа с файлами в терминале.',
    'Surf CLI — AI chat and coding agent in your terminal', 'Install Surf CLI, sign in with Surf, choose a model and work with files from the command line.'],
  '/docs': ['Справка по мессенджеру Surf', 'Инструкции по работе с чатами, звонками, каналами и настройками Surf. Поиск по документации.',
    'Surf Messenger documentation', 'Search guides for Surf chats, calls, channels and account settings.'],
  '/about': ['О мессенджере Surf', 'Как устроен Surf и какие задачи решает команда мессенджера.', 'About Surf Messenger', 'Learn about Surf and the team behind the messenger.'],
  '/events': ['Мероприятия Surf', 'Расписание встреч сообщества Surf, даты, формат и место проведения.', 'Surf events', 'Dates, locations and details of Surf community events.'],
  '/blog': ['Блог Surf — новости мессенджера и инструкции', 'Обновления Surf, примеры использования Opus и инструкции от команды мессенджера.', 'Surf blog — updates and guides', 'Product news, Opus examples and tutorials from the Surf team.'],
  '/privacy': ['Политика конфиденциальности Surf', 'Как Surf обрабатывает и защищает персональные данные пользователей.', 'Surf privacy policy', 'How Surf processes and protects personal data.'],
  '/agreement': ['Пользовательское соглашение Surf', 'Условия использования мессенджера Surf, права и обязанности пользователей.', 'Surf user agreement', 'Terms of use, rights and responsibilities for Surf users.'],
  '/contacts': ['Контакты и реквизиты Surf', 'Как связаться с поддержкой Surf по вопросам аккаунта, оплаты и персональных данных.', 'Surf contacts and support', 'Contact Surf support about your account, payments and personal data.'],
}

for (const [path, { ru, en }] of Object.entries(guides)) {
  pages[path] = [ru.title, ru.intro, en.title, en.intro]
}

export function pageUrl(path: string, lang = 'ru') {
  return origin + (lang === 'en' ? '/en' + (path === '/' ? '' : path) : path)
}

export function isoDate(date: string) {
  const timestamp = Date.parse(date)
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : undefined
}

export function json(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}
