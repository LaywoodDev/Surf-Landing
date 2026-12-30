type Guide = {
  label: string
  title: string
  intro: string
  sections: [string, string][]
  faq: [string, string][]
}

export const guides: Record<string, { ru: Guide, en: Guide }> = {
  '/ai-messenger': {
    ru: {
      label: 'Мессенджер с ИИ',
      title: 'Как работать с PDF в мессенджере со встроенным ИИ',
      intro: 'В Surf можно отправить документ помощнику Opus и задать вопросы по тексту. Разберём на примере программы конференции, как выбрать доклады и поставить напоминание.',
      sections: [
        ['Найдите нужные выступления', 'Откройте отдельный чат с Opus, прикрепите PDF с программой и напишите: «Выбери доклады про мобильные приложения после 14:00. Для каждого укажи время, зал и страницу в программе».'],
        ['Проверьте, где придётся выбирать', 'В том же чате спросите: «Какие доклады пересекаются по времени? Оставь между выступлениями хотя бы 15 минут на переход». Сверьте предложенный маршрут с исходной таблицей: ИИ может перепутать соседние строки.'],
        ['Поставьте напоминание', 'Если доклад начинается в 15:00, попросите: «Напомни мне 12 марта в 14:45 пройти в зал Б». Укажите свою дату и проверьте время в списке активных напоминаний.'],
      ],
      faq: [
        ['Нужно ли добавлять Opus в группу?', 'Для разбора PDF достаточно отдельного чата с Opus. Вызов помощника через @opus в общей переписке доступен с Surf Pro.'],
        ['Как получить короткий ответ для коллег?', 'Попросите: «Составь сообщение из трёх строк: где встречаемся, во сколько и на какой доклад идём». Проверьте текст перед отправкой в группу.'],
      ],
    },
    en: {
      label: 'AI messenger', title: 'How to read a PDF in a messenger with built-in AI',
      intro: 'Send a document to Opus in Surf and ask questions about it. Here’s how to pick talks from a conference schedule and set a reminder for the first session.',
      sections: [
        ['Find talks that interest you', 'Open your Opus chat, attach the conference PDF and ask: “Find talks about mobile apps after 2 pm. List the start time, room and PDF page for each one.”'],
        ['Check for scheduling conflicts', 'In the same chat, ask: “Which talks overlap? Leave at least 15 minutes between sessions to change rooms.” Compare the proposed itinerary with the original timetable. AI can mix up adjacent rows.'],
        ['Set a reminder', 'For a 3 pm talk, try: “Remind me on March 12 at 2:45 pm to head to Room B.” Use the date of your event and check the time in your active reminders.'],
      ],
      faq: [
        ['Do I need to add Opus to a group?', 'Your dedicated Opus chat is enough to review a PDF. Mentioning @opus in a group conversation requires Surf Pro.'],
        ['How can I share a short plan with colleagues?', 'Ask: “Write three lines covering where to meet, when to arrive and which talk we’ll attend.” Check the draft before sending it to the group.'],
      ],
    },
  },
  '/ai-agents': {
    ru: {
      label: 'ИИ-агенты', title: 'Как настроить ИИ-агента в мессенджере Surf',
      intro: 'В Surf Pro можно сохранить инструкции для агента Opus. Например, поручить ему каждую неделю собирать из заметок список задач с ответственными и сроками.',
      sections: [
        ['Создайте агента для итогов встреч', 'В разделе «Мои агенты» нажмите «Создать агента». Назовите его «Итоги встреч». В поле «Инструкции» задайте формат, который команда использует каждую неделю.'],
        ['Пример инструкции', '«Раздели заметки на решения, задачи и открытые вопросы. Для каждой задачи укажи исполнителя и срок. Если в заметках их нет, напиши „уточнить“. Сохраняй формулировки дат из исходного текста».'],
        ['Проверьте на двух фразах', 'Сохраните агента. В чате с Opus введите @, выберите «Итоги встреч» и отправьте: «Лена пришлёт макет в пятницу. Ещё нужно согласовать бюджет». Проверьте, что агент оставил срок и исполнителя для бюджета на уточнение.'],
      ],
      faq: [
        ['Нужно ли подключать интеграции?', 'Для этого примера достаточно текста заметок. Если задаче нужен внешний сервис, проверьте разрешения в разделе «Доступы» и общие настройки интеграции.'],
        ['Можно ли приложить свои правила?', 'Да. В настройках агента можно добавить файл с инструкциями в формате TXT, Markdown, XLSX или PDF. Например, приложите шаблон протокола встречи.'],
      ],
    },
    en: {
      label: 'AI agents', title: 'How to set up an AI agent in Surf Messenger',
      intro: 'Surf Pro lets you save instructions for an Opus agent. For example, you can turn weekly meeting notes into a list of tasks, owners and deadlines.',
      sections: [
        ['Create a meeting notes agent', 'Open My agents, choose Create agent and name it “Meeting notes”. Use the Instructions field to describe the format your team follows each week.'],
        ['Sample instructions', '“Split the notes into decisions, tasks and open questions. List an owner and a deadline for each task. If either is missing, write ‘to confirm’. Keep dates exactly as written.”'],
        ['Test with two sentences', 'Save the agent. Type @ in your Opus chat, select Meeting notes and send: “Lena will share the mockup on Friday. We also need budget approval.” Check that the budget task has both its owner and deadline marked for confirmation.'],
      ],
      faq: [
        ['Do I need to connect an integration?', 'The pasted notes are enough for this example. For tasks involving an external service, review both the agent’s permissions and your general integration settings.'],
        ['Can I attach my own guidelines?', 'Yes. Add a TXT, Markdown, XLSX or PDF file in the agent settings. A meeting minutes template is a good starting point.'],
      ],
    },
  },
  '/telegram-alternative': {
    ru: {
      label: 'Альтернатива Telegram', title: 'Surf как альтернатива Telegram для рабочего чата',
      intro: 'Чтобы понять, подойдёт ли команде Surf, проведите в нём одну рабочую встречу. Оставьте историю в Telegram, а в Surf создайте группу для обсуждения новой задачи.',
      sections: [
        ['Пригласите коллег по ссылке', 'В Surf откройте создание чата, выберите группу, добавьте участников и задайте название. Нажмите на заголовок группы, создайте ссылку-приглашение и отправьте её коллегам в текущий чат Telegram.'],
        ['Подготовьте материалы', 'Отправьте в новую группу повестку и нужные файлы. В настройках группы проверьте, кто может публиковать ссылки, отправлять документы и приглашать участников. Попросите коллегу открыть файл с телефона.'],
        ['Проверьте, как команда подводит итоги', 'После встречи соберите решения в одном сообщении. Если используете Surf Pro, попробуйте вызвать @opus в чате: «Какие вопросы остались без ответа?» Сверьте ответ с обсуждением и договоритесь, где продолжите работу.'],
      ],
      faq: [
        ['Что произойдёт со старыми сообщениями?', 'Ссылка приглашает в новую группу Surf. Переписка из Telegram по ней не переносится. Заранее выберите материалы, которыми можно поделиться в новой группе.'],
        ['Всем нужно устанавливать приложение?', 'Коллеги могут открыть веб-версию Surf на компьютере или телефоне и войти в аккаунт. Для Android также есть приложение в RuStore.'],
      ],
    },
    en: {
      label: 'Telegram alternative', title: 'Trying Surf as a Telegram alternative for team chat',
      intro: 'Try one team meeting in Surf before moving a project. Keep your message history in Telegram and create a Surf group for the next task.',
      sections: [
        ['Invite colleagues with a link', 'Start a new chat in Surf, choose a group, add members and name it. Open the group header, create an invite link and share it with colleagues in your existing Telegram chat.'],
        ['Share the meeting materials', 'Post the agenda and files in the new group. Check who can share links, send documents and invite members in group settings. Ask a teammate to open a file on their phone.'],
        ['Review what the team decided', 'After the meeting, put the decisions in one message. With Surf Pro, try asking @opus in the chat: “Which questions are still open?” Compare the answer with the discussion and agree where to continue working.'],
      ],
      faq: [
        ['What happens to our message history?', 'The link invites people to a new Surf group. Your Telegram history stays in Telegram. Choose which materials you have permission to share in the new group.'],
        ['Does everyone need to install an app?', 'Colleagues can sign in to Surf in a desktop or mobile browser. An Android app is also available on RuStore.'],
      ],
    },
  },
}
