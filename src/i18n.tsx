/* Словари и провайдер живут вместе: правило fast-refresh ругается на смешанный экспорт. */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type ReactNode } from 'react'

export type Lang = 'en' | 'ru' | 'be'

export interface ExperienceItem {
  company: string
  role: string
  period: string
  current?: boolean
  bullets: string[]
  tags: string[]
}

export interface Translation {
  nav: { about: string; experience: string; stack: string; openSource: string; projects: string; articles: string; writing: string; contact: string }
  hero: {
    badge: string
    role: string
    tagline: string
    location: string
    ctaContact: string
    ctaGithub: string
  }
  stats: { value: string; label: string }[]
  about: {
    label: string
    heading: string
    p1: string
    p2: string
    interestsLabel: string
    interests: string[]
    languagesLabel: string
    languages: { name: string; level: string; pct: number }[]
  }
  experience: {
    label: string
    heading: string
    items: ExperienceItem[]
  }
  stack: {
    label: string
    heading: string
    groups: { title: string; items: string[] }[]
  }
  openSource: {
    label: string
    heading: string
    sub: string
    viewRepo: string
    items: { name: string; desc: string }[]
  }
  projects: {
    label: string
    heading: string
    sub: string
    viewRepo: string
    viewSite: string
    items: { name: string; desc: string }[]
  }
  articles: {
    label: string
    heading: string
    sub: string
    readOnMedium: string
    relatedPrefix: string
    items: { slug: string; desc: string }[]
  }
  writing: {
    label: string
    heading: string
    sub: string
    readMore: string
  }
  contact: {
    label: string
    heading: string
    text: string
    cta: string
    profilesLabel: string
  }
  explore: {
    lead: string
    experience: string
    afterExperience: string
    stack: string
    afterStack: string
    openSource: string
    afterOpenSource: string
    projects: string
    afterProjects: string
    writing: string
    tail: string
  }
  footer: { rights: string; built: string; also: string }
}

const en: Translation = {
  nav: { about: 'About me', experience: 'Work experience', stack: 'Tech stack', openSource: 'Open source', projects: 'Projects', articles: 'Articles', writing: 'Technical writing', contact: 'Contact details' },
  hero: {
    badge: 'Open to work',
    role: 'Backend Tech Lead · AI Engineer · Open-Source Author',
    tagline: 'Python Django / FastAPI developer. I build backends and applied AI products with LLMs. Engineering since 2014; web development since 2021.',
    location: 'Minsk, Belarus · Open to relocation',
    ctaContact: 'Get in touch',
    ctaGithub: 'View GitHub profile',
  },
  stats: [
    { value: '12+', label: 'Years in engineering' },
    { value: '20+', label: 'Public repositories' },
    { value: '5', label: 'PyPI packages' },
    { value: '10+', label: 'Technical articles' },
  ],
  about: {
    label: 'About me',
    heading: 'Engineering leader who ships AI products',
    p1: 'Python Django / FastAPI developer and backend developer, Minsk, Belarus, remote. Tech Lead and AI Engineer with an engineering career spanning electronics, industrial automation and software since 2014. Since 2021, I have focused on Python and JavaScript web development. At MVLab, I connected Siemens PLCs, Linux servers and Python backends on factory floors. Today I build backend systems and applied AI products.',
    p2: 'I run technical interviews and code reviews, and make architecture decisions grounded in domain-driven design. I value autonomy, measurable outcomes and a seat at the table when product decisions are made.',
    interestsLabel: 'What drives me',
    interests: ['Complex architecture', 'Model inference optimization', 'AI automation', 'Open source', 'Product thinking', 'Mentoring'],
    languagesLabel: 'Languages',
    languages: [
      { name: 'Belarusian', level: 'Native', pct: 100 },
      { name: 'Russian', level: 'Native', pct: 100 },
      { name: 'English', level: 'Professional working', pct: 75 },
    ],
  },
  experience: {
    label: 'Career',
    heading: 'Work experience',
    items: [
      {
        company: 'Alusoft',
        role: 'Backend Tech Lead',
        period: 'Mar 2025 — Present',
        current: true,
        bullets: [
          'Lead backend development of AI-native products: FastAPI/Django services with LLM integration (vLLM, Ollama), production AI agents and MCP integrations.',
          'Introduced CI/CD with smooth zero-downtime production deploys and unit-test coverage across services.',
          'Restructured backend services around domain boundaries using domain-driven design.',
          'Run technical interviews and code reviews; set backend engineering standards for the team.',
        ],
        tags: ['FastAPI', 'Django', 'vLLM', 'AI agents', 'MCP', 'CI/CD', 'DDD'],
      },
      {
        company: 'AlusoftBel',
        role: 'Software Engineer',
        period: 'May 2021 — Jun 2025',
        bullets: [
          'Internal web development: Python backends (Django, DRF, Celery) with Vue.js frontends on PostgreSQL / MySQL.',
          'Built vector search, embeddings and RAG pipelines over production data.',
          'Daily development with Cursor AI and AI-assisted workflows.',
        ],
        tags: ['Django', 'DRF', 'Celery', 'Vue.js', 'PostgreSQL', 'Cursor AI'],
      },
      {
        company: 'MVLab',
        role: 'Software Engineer',
        period: 'Oct 2019 — May 2021',
        bullets: [
          'Sewage pumping station (SPS) control system: Siemens PLC + Linux servers + Python backend.',
          'Weighing station with license-plate recognition on Siemens S7-1200.',
          'Machine-vision system detecting knots in boards on a sawmill line.',
          'Crane-operation optimization on Siemens S7-400.',
        ],
        tags: ['Siemens PLC', 'OPC UA', 'Python', 'Linux', 'Computer Vision'],
      },
      {
        company: 'AST Expert',
        role: 'Automation Engineer',
        period: 'Sep 2018 — Nov 2019',
        bullets: [
          'Industrial automation: PLC-based control systems and process instrumentation for manufacturing facilities.',
        ],
        tags: ['PLC', 'SCADA', 'Automation'],
      },
      {
        company: 'Belshina',
        role: 'Electronics Engineer',
        period: 'Aug 2014 — Sep 2018',
        bullets: [
          'Electronics engineering at one of the largest tire manufacturers in Eastern Europe: maintenance and development of electronic control systems.',
        ],
        tags: ['Electronics', 'Industrial systems'],
      },
    ],
  },
  stack: {
    label: 'Capabilities',
    heading: 'Tech stack',
    groups: [
      { title: 'Backend', items: ['Python', 'FastAPI', 'Django', 'DRF', 'Celery', 'SQL', 'PostgreSQL', 'MySQL', 'ORM', 'Alembic'] },
      { title: 'AI / ML', items: ['LLM integration', 'vLLM', 'Ollama', 'Vector search', 'Embeddings', 'RAG', 'AI agents', 'MCP'] },
      { title: 'DevOps & Servers', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Linux', 'Jenkins', 'TimescaleDB'] },
      { title: 'Frontend', items: ['Vue.js', 'Nuxt', 'React (dashboards)', 'HTML', 'JavaScript', 'Responsive design', 'SEO'] },
    ],
  },
  openSource: {
    label: 'Open source',
    heading: 'Published Python libraries',
    sub: 'Reusable packages on PyPI — Django admin tooling, FastAPI CRUD generators, vector search, LLM routing and OpenRouter management.',
    viewRepo: 'GitHub',
    items: [
      {
        name: 'fastapi-viewsets',
        desc: 'DRF-style viewsets for FastAPI with SQLAlchemy, Tortoise and Peewee adapters plus Pydantic v2 support.',
      },
      {
        name: 'django-graph-search',
        desc: 'Vector search for Django models with graph relations, optional LangGraph pipeline and conversational search.',
      },
      {
        name: 'llm-cache-router',
        desc: 'Semantic cache, multi-provider LLM router and cost tracker (OpenAI, Anthropic, Gemini, Ollama, MiniMax and more).',
      },
      {
        name: 'django-openrouter',
        desc: 'Reusable Django app for OpenRouter models, usage profiles, budgets and request logs from Django admin.',
      },
      {
        name: 'django-modelsheet',
        desc: 'Spreadsheet editing, formulas and previewed bulk operations for Django Admin.',
      },
    ],
  },
  projects: {
    label: 'Projects',
    heading: 'Products & tools',
    sub: 'Shipped apps and side tools beyond the PyPI libraries — iOS, CLI utilities and integrations.',
    viewRepo: 'View repository',
    viewSite: 'Visit site',
    items: [
      { name: 'EchoLang', desc: 'Offline AI voice translator for iPhone — on-device Whisper speech recognition and TranslateGemma translation via MLX. 33 languages, no cloud, no accounts, fully private.' },
      { name: 'testcaseer', desc: 'CLI tool that transforms browser actions into ready-to-use test cases. Stop writing them by hand.' },
    ],
  },
  articles: {
    label: 'Articles',
    heading: 'Medium essays',
    sub: 'Long-form posts on Django, FastAPI, LLM tooling and engineering — published on Medium as @chitsalex.',
    readOnMedium: 'Read on Medium',
    relatedPrefix: 'Covers the open-source library',
    items: [
      {
        slug: 'django-openrouter-manage-django',
        desc: 'How I manage OpenRouter models, retries, fallbacks and request logs from Django admin instead of scattering model IDs across feature code.',
      },
      {
        slug: 'fastapi-viewsets-soft-deletes',
        desc: 'What changed in fastapi-viewsets: soft deletes, nested resources, search and filters — DRF-style ViewSets without rewriting the same five endpoints.',
      },
      {
        slug: 'ai-writes-code-programmers',
        desc: 'Why the “developers are doomed” cycle keeps missing the point — and what the research actually says about what programmers still do.',
      },
      {
        slug: 'shop-admin-fastapi-viewsets',
        desc: 'A walkthrough of a shop admin CRUD panel built in minutes with fastapi-viewsets instead of hand-written LIST/GET/POST/PATCH/DELETE routes.',
      },
    ],
  },
  writing: {
    label: 'Writing',
    heading: 'Articles & essays',
    sub: 'I write about FastAPI, Django, LLM tooling and the realities of shipping AI products.',
    readMore: 'Read article',
  },
  contact: {
    label: 'Contact',
    heading: 'Let’s build something exceptional',
    text: 'Open to Tech Lead / AI Engineer roles in product-driven, AI-native teams — and to interesting collaborations in open source.',
    cta: 'Write me on LinkedIn',
    profilesLabel: 'Find me on',
  },
  explore: {
    lead: 'More context is in the ',
    experience: 'work experience timeline',
    afterExperience: ', the ',
    stack: 'full tech stack',
    afterStack: ', the ',
    openSource: 'open-source libraries',
    afterOpenSource: ', ',
    projects: 'projects',
    afterProjects: ', and the ',
    writing: 'technical articles',
    tail: '.',
  },
  footer: { rights: '© 2026 Alexander Valenchits', built: 'Tech Lead & AI Engineer', also: 'Also on this site' },
}

const ru: Translation = {
  nav: { about: 'Обо мне', experience: 'Опыт работы', stack: 'Технический стек', openSource: 'Open source', projects: 'Проекты', articles: 'Статьи', writing: 'Технические статьи', contact: 'Контактные данные' },
  hero: {
    badge: 'Открыт к предложениям',
    role: 'Backend Tech Lead · AI-инженер · автор open source',
    tagline: 'Python-разработчик Django/FastAPI, Минск. Разрабатываю backend и прикладные AI-продукты с LLM. В инженерии с 2014 года, в веб-разработке — с 2021.',
    location: 'Минск, Беларусь · Готов к релокации',
    ctaContact: 'Связаться со мной',
    ctaGithub: 'Профиль на GitHub',
  },
  stats: [
    { value: '12+', label: 'лет в инженерии' },
    { value: '20+', label: 'публичных репозиториев' },
    { value: '5', label: 'пакета на PyPI' },
    { value: '10+', label: 'технических статей' },
  ],
  about: {
    label: 'Обо мне',
    heading: 'Инженерный лидер, который выпускает AI-продукты',
    p1: 'Python-разработчик Django/FastAPI, Минск. Tech Lead и AI-инженер. С 2014 года работаю в инженерии: электроника, промышленная автоматизация и программное обеспечение. С 2021 года специализируюсь на веб-разработке на Python и JavaScript. В MVLab связывал PLC Siemens, Linux-серверы и Python-backend на производстве; сейчас создаю backend-системы и прикладные AI-продукты.',
    p2: 'Провожу технические интервью и код-ревью, принимаю архитектурные решения на основе domain-driven design. Ценю автономию, измеримые результаты и участие в продуктовых решениях — а не просто закрытие тикетов.',
    interestsLabel: 'Что меня вдохновляет',
    interests: ['Сложная архитектура', 'Оптимизация инференса моделей', 'AI-автоматизация', 'Открытый код', 'Продуктовое мышление', 'Менторство'],
    languagesLabel: 'Языки',
    languages: [
      { name: 'Беларуская', level: 'Родной', pct: 100 },
      { name: 'Русский', level: 'Родной', pct: 100 },
      { name: 'English', level: 'Professional working', pct: 75 },
    ],
  },
  experience: {
    label: 'Карьера',
    heading: 'Опыт работы',
    items: [
      {
        company: 'Alusoft',
        role: 'Backend Tech Lead',
        period: 'Мар 2025 — настоящее время',
        current: true,
        bullets: [
          'Руковожу backend-разработкой AI-native продуктов: сервисы FastAPI/Django с интеграцией LLM (vLLM, Ollama), продакшн AI-агенты и MCP-интеграции.',
          'Внедрил CI/CD: плавный бесшовный деплой в продакшн без простоев и покрытие сервисов unit-тестами.',
          'Реорганизовал backend-сервисы по границам предметных областей с применением DDD.',
          'Провожу технические интервью и код-ревью; задаю стандарты backend-разработки в команде.',
        ],
        tags: ['FastAPI', 'Django', 'vLLM', 'AI-агенты', 'MCP', 'CI/CD', 'DDD'],
      },
      {
        company: 'АлюсофтБел',
        role: 'Программист',
        period: 'Май 2021 — июн 2025',
        bullets: [
          'Внутренняя веб-разработка: backend на Python (Django, DRF, Celery) и фронтенды на Vue.js, PostgreSQL / MySQL.',
          'Построил vector search, embeddings и RAG-пайплайны над продакшн-данными.',
          'Ежедневная разработка с Cursor AI и AI-ассистированными процессами.',
        ],
        tags: ['Django', 'DRF', 'Celery', 'Vue.js', 'PostgreSQL', 'Cursor AI'],
      },
      {
        company: 'МВЛАБ',
        role: 'Инженер-программист',
        period: 'Окт 2019 — май 2021',
        bullets: [
          'Управление канализационной насосной станцией (КНС): Siemens PLC + Linux-серверы + Python-backend.',
          'Весовая станция с распознаванием автомобильных номеров на Siemens S7-1200.',
          'Система машинного зрения для распознавания сучков на распиле досок.',
          'Оптимизация работы кранов на Siemens S7-400.',
        ],
        tags: ['Siemens PLC', 'OPC UA', 'Python', 'Linux', 'Computer Vision'],
      },
      {
        company: 'АСТ Эксперт',
        role: 'Инженер по автоматизации',
        period: 'Сен 2018 — ноя 2019',
        bullets: [
          'Промышленная автоматизация: системы управления на базе PLC и КИПиА для производственных объектов.',
        ],
        tags: ['PLC', 'SCADA', 'Автоматизация'],
      },
      {
        company: 'ОАО «Белшина»',
        role: 'Инженер-электроник',
        period: 'Авг 2014 — сен 2018',
        bullets: [
          'Инженер-электроник на одном из крупнейших шинных заводов Восточной Европы: обслуживание и развитие электронных систем управления.',
        ],
        tags: ['Электроника', 'Промышленные системы'],
      },
    ],
  },
  stack: {
    label: 'Компетенции',
    heading: 'Технический стек',
    groups: [
      { title: 'Backend', items: ['Python', 'FastAPI', 'Django', 'DRF', 'Celery', 'SQL', 'PostgreSQL', 'MySQL', 'ORM', 'Alembic'] },
      { title: 'AI / ML', items: ['Интеграция LLM', 'vLLM', 'Ollama', 'Vector search', 'Embeddings', 'RAG', 'AI-агенты', 'MCP'] },
      { title: 'DevOps и серверы', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Linux', 'Jenkins', 'TimescaleDB'] },
      { title: 'Frontend', items: ['Vue.js', 'Nuxt', 'React (дашборды)', 'HTML', 'JavaScript', 'Адаптивная вёрстка', 'SEO'] },
    ],
  },
  openSource: {
    label: 'Open source',
    heading: 'Опубликованные Python-библиотеки',
    sub: 'Пакеты на PyPI — инструменты для Django Admin, CRUD в FastAPI, векторный поиск, маршрутизация LLM и управление OpenRouter.',
    viewRepo: 'GitHub',
    items: [
      {
        name: 'fastapi-viewsets',
        desc: 'ViewSets в стиле DRF для FastAPI: адаптеры SQLAlchemy, Tortoise и Peewee, поддержка Pydantic v2.',
      },
      {
        name: 'django-graph-search',
        desc: 'Векторный поиск по моделям Django с обходом графа связей, опциональный LangGraph и диалоговый поиск.',
      },
      {
        name: 'llm-cache-router',
        desc: 'Семантический кэш, мультипровайдерный роутер LLM и учёт затрат (OpenAI, Anthropic, Gemini, Ollama, MiniMax и др.).',
      },
      {
        name: 'django-openrouter',
        desc: 'Django-приложение для моделей OpenRouter, профилей использования, бюджетов и логов запросов в admin.',
      },
      {
        name: 'django-modelsheet',
        desc: 'Табличное редактирование, формулы и предпросмотр массовых операций в Django Admin.',
      },
    ],
  },
  projects: {
    label: 'Проекты',
    heading: 'Продукты и инструменты',
    sub: 'Выпущенные приложения и утилиты помимо PyPI-библиотек — iOS, CLI и интеграции.',
    viewRepo: 'Смотреть репозиторий',
    viewSite: 'Открыть сайт',
    items: [
      { name: 'EchoLang', desc: 'Офлайн AI-переводчик голоса для iPhone — распознавание речи Whisper и перевод TranslateGemma прямо на устройстве через MLX. 33 языка, без облака и аккаунтов, полная приватность.' },
      { name: 'testcaseer', desc: 'CLI-инструмент, превращающий действия в браузере в готовые тест-кейсы. Хватит писать их вручную.' },
    ],
  },
  articles: {
    label: 'Статьи',
    heading: 'Публикации на Medium',
    sub: 'Развёрнутые посты про Django, FastAPI, LLM-инструменты и инженерию — на Medium под @chitsalex.',
    readOnMedium: 'Читать на Medium',
    relatedPrefix: 'Про open-source библиотеку',
    items: [
      {
        slug: 'django-openrouter-manage-django',
        desc: 'Как я управляю моделями OpenRouter, ретраями, fallback и логами запросов из Django admin, а не размазываю ID моделей по коду фич.',
      },
      {
        slug: 'fastapi-viewsets-soft-deletes',
        desc: 'Что нового в fastapi-viewsets: soft delete, вложенные ресурсы, поиск и фильтры — ViewSets в стиле DRF без переписывания одних и тех же пяти эндпоинтов.',
      },
      {
        slug: 'ai-writes-code-programmers',
        desc: 'Почему цикл «разработчикам конец» снова и снова промахивается — и что исследования говорят о реальной работе программистов.',
      },
      {
        slug: 'shop-admin-fastapi-viewsets',
        desc: 'Разбор админки магазина на CRUD за минуты с fastapi-viewsets вместо ручных LIST/GET/POST/PATCH/DELETE маршрутов.',
      },
    ],
  },
  writing: {
    label: 'Публикации',
    heading: 'Статьи и эссе',
    sub: 'Пишу о FastAPI, Django, LLM-инструментах и реальном опыте выпуска AI-продуктов.',
    readMore: 'Читать статью',
  },
  contact: {
    label: 'Контакты',
    heading: 'Давайте создадим что-то выдающееся',
    text: 'Открыт к ролям Tech Lead / AI Engineer в продуктовых AI-native командах — и к интересным коллаборациям в open source.',
    cta: 'Написать в LinkedIn',
    profilesLabel: 'Мои профили',
  },
  explore: {
    lead: 'Дальше по странице: ',
    experience: 'хронология опыта работы',
    afterExperience: ', ',
    stack: 'полный технический стек',
    afterStack: ', ',
    openSource: 'open-source библиотеки',
    afterOpenSource: ', ',
    projects: 'проекты',
    afterProjects: ' и ',
    writing: 'технические статьи',
    tail: '.',
  },
  footer: { rights: '© 2026 Alexander Valenchits', built: 'Tech Lead & AI Engineer', also: 'Ещё на сайте' },
}

const be: Translation = {
  nav: { about: 'Пра мяне', experience: 'Вопыт працы', stack: 'Тэхнічны стэк', openSource: 'Open source', projects: 'Праекты', articles: 'Артыкулы', writing: 'Тэхнічныя артыкулы', contact: 'Кантактныя даныя' },
  hero: {
    badge: 'Адкрыты да прапаноў',
    role: 'Backend Tech Lead · AI-інжынер · аўтар open source',
    tagline: 'Python-распрацоўшчык Django/FastAPI, Мінск. Распрацоўваю backend і прыкладныя AI-прадукты з LLM. У інжынерыі з 2014 года, у вэб-распрацоўцы — з 2021.',
    location: 'Мінск, Беларусь · Гатовы да рэлакацыі',
    ctaContact: 'Звязацца са мной',
    ctaGithub: 'Профіль на GitHub',
  },
  stats: [
    { value: '12+', label: 'гадоў у інжынерыі' },
    { value: '20+', label: 'публічных рэпазиторыяў' },
    { value: '5', label: 'пакетаў на PyPI' },
    { value: '10+', label: 'тэхнічных артыкулаў' },
  ],
  about: {
    label: 'Пра мяне',
    heading: 'Інжынерны лідар, які выпускае AI-прадукты',
    p1: 'Python-распрацоўшчык Django/FastAPI, Мінск. Tech Lead і AI-інжынер. З 2014 года працую ў інжынерыі: электроніка, прамысловая аўтаматызацыя і праграмнае забеспячэнне. З 2021 года спецыялізуюся на вэб-распрацоўцы на Python і JavaScript. У MVLab злучаў PLC Siemens, Linux-серверы і Python-backend на вытворчасці; цяпер ствараю backend-сістэмы і прыкладныя AI-прадукты.',
    p2: 'Праводжу тэхнічныя сумоўі і код-рэв’ю, прымаю архітэктурныя рашэнні на аснове domain-driven design. Цаню аўтаномію, вымерныя вынікі і ўдзел у прадуктовых рашэннях, а не проста закрыццё тыкетаў.',
    interestsLabel: 'Што мяне натхняе',
    interests: ['Складаная архітэктура', 'Аптымізацыя інферэнсу мадэляў', 'AI-аўтаматызацыя', 'Адкрыты код', 'Прадуктовае мысленне', 'Ментарства'],
    languagesLabel: 'Мовы',
    languages: [
      { name: 'Беларуская', level: 'Родная', pct: 100 },
      { name: 'Русская', level: 'Родная', pct: 100 },
      { name: 'English', level: 'Professional working', pct: 75 },
    ],
  },
  experience: {
    label: 'Кар’ера',
    heading: 'Вопыт працы',
    items: [
      {
        company: 'Alusoft',
        role: 'Backend Tech Lead',
        period: 'Сак 2025 — цяпер',
        current: true,
        bullets: [
          'Кірую backend-распрацоўкай AI-native прадуктаў: сэрвісы FastAPI/Django з інтэграцыяй LLM (vLLM, Ollama), прадакшн AI-агенты і MCP-інтэграцыі.',
          'Укараніў CI/CD: плыўны бясшвовы дэплой у прадакшн без простояў і пакрыццё сэрвісаў unit-тэстамі.',
          'Рэарганізаваў backend-сервісы паводле межаў прадметных абласцей з прымяненнем DDD.',
          'Праводжу тэхнічныя сумоўі і код-рэв’ю; задаю стандарты backend-распрацоўкі ў камандзе.',
        ],
        tags: ['FastAPI', 'Django', 'vLLM', 'AI-агенты', 'MCP', 'CI/CD', 'DDD'],
      },
      {
        company: 'АлюсофтБел',
        role: 'Праграміст',
        period: 'Май 2021 — чэр 2025',
        bullets: [
          'Унутраная вэб-распрацоўка: backend на Python (Django, DRF, Celery) і фронтэнды на Vue.js, PostgreSQL / MySQL.',
          'Пабудаваў vector search, embeddings і RAG-канвееры над прадакшн-дадзенымі.',
          'Штодзённая распрацоўка з Cursor AI і AI-асіставанымі працэсамі.',
        ],
        tags: ['Django', 'DRF', 'Celery', 'Vue.js', 'PostgreSQL', 'Cursor AI'],
      },
      {
        company: 'МВЛАБ',
        role: 'Інжынер-праграміст',
        period: 'Кас 2019 — май 2021',
        bullets: [
          'Кіраванне каналізацыйнай насоснай станцыяй (КНС): Siemens PLC + Linux-серверы + Python-backend.',
          'Вагавая станцыя з распазнаваннем аўтамабільных нумароў на Siemens S7-1200.',
          'Сістэма машыннага зроку для распазнавання сучкоў на распілоўцы досак.',
          'Аптымізацыя работы кранаў на Siemens S7-400.',
        ],
        tags: ['Siemens PLC', 'OPC UA', 'Python', 'Linux', 'Computer Vision'],
      },
      {
        company: 'АСТ Эксперт',
        role: 'Інжынер па аўтаматызацыі',
        period: 'Вер 2018 — ліс 2019',
        bullets: [
          'Прамысловая аўтаматызацыя: сістэмы кіравання на базе PLC і КІПіА для вытворчых аб’ектаў.',
        ],
        tags: ['PLC', 'SCADA', 'Аўтаматызацыя'],
      },
      {
        company: 'ААТ «Белшына»',
        role: 'Інжынер-электронік',
        period: 'Жні 2014 — вер 2018',
        bullets: [
          'Інжынер-электронік на адным з найбуйнейшых шынных заводаў Усходняй Еўропы: абслугоўванне і развіццё электронных сістэм кіравання.',
        ],
        tags: ['Электроніка', 'Прамысловыя сістэмы'],
      },
    ],
  },
  stack: {
    label: 'Кампетэнцыі',
    heading: 'Тэхнічны стэк',
    groups: [
      { title: 'Backend', items: ['Python', 'FastAPI', 'Django', 'DRF', 'Celery', 'SQL', 'PostgreSQL', 'MySQL', 'ORM', 'Alembic'] },
      { title: 'AI / ML', items: ['Інтэграцыя LLM', 'vLLM', 'Ollama', 'Vector search', 'Embeddings', 'RAG', 'AI-агенты', 'MCP'] },
      { title: 'DevOps і серверы', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Linux', 'Jenkins', 'TimescaleDB'] },
      { title: 'Frontend', items: ['Vue.js', 'Nuxt', 'React (дашборды)', 'HTML', 'JavaScript', 'Адаптыўная вёрстка', 'SEO'] },
    ],
  },
  openSource: {
    label: 'Open source',
    heading: 'Апублікаваныя Python-бібліятэкі',
    sub: 'Пакеты на PyPI — інструменты для Django Admin, CRUD у FastAPI, вектарны пошук, маршрутызацыя LLM і кіраванне OpenRouter.',
    viewRepo: 'GitHub',
    items: [
      {
        name: 'fastapi-viewsets',
        desc: 'ViewSets у стылі DRF для FastAPI: адаптары SQLAlchemy, Tortoise і Peewee, падтрымка Pydantic v2.',
      },
      {
        name: 'django-graph-search',
        desc: 'Вектарны пошук па мадэлях Django з абходам графа сувязей, опцыянальны LangGraph і дыялагавы пошук.',
      },
      {
        name: 'llm-cache-router',
        desc: 'Семантычны кэш, мультыправайдарны роутар LLM і ўлік выдаткаў (OpenAI, Anthropic, Gemini, Ollama, MiniMax і інш.).',
      },
      {
        name: 'django-openrouter',
        desc: 'Django-прыкладанне для мадэляў OpenRouter, профіляў выкарыстання, бюджэтаў і логаў запытаў у admin.',
      },
      {
        name: 'django-modelsheet',
        desc: 'Таблічнае рэдагаванне, формулы і папярэдні прагляд масавых аперацый у Django Admin.',
      },
    ],
  },
  projects: {
    label: 'Праекты',
    heading: 'Прадукты і інструменты',
    sub: 'Выпушчаныя прыкладанні і ўтыліты акрамя PyPI-бібліятэк — iOS, CLI і інтэграцыі.',
    viewRepo: 'Глядзець рэпазиторый',
    viewSite: 'Адкрыць сайт',
    items: [
      { name: 'EchoLang', desc: 'Афлайн AI-перакладчык голасу для iPhone — распазнаванне маўлення Whisper і пераклад TranslateGemma непасрэдна на прыладзе праз MLX. 33 мовы, без воблака і акаунтаў, поўная прыватнасць.' },
      { name: 'testcaseer', desc: 'CLI-інструмент, які ператварае дзеянні ў браўзеры ў гатовыя тэст-кейсы. Больш не трэба пісаць іх уручную.' },
    ],
  },
  articles: {
    label: 'Артыкулы',
    heading: 'Публікацыі на Medium',
    sub: 'Разгорнутыя посты пра Django, FastAPI, LLM-інструменты і інжынерыю — на Medium як @chitsalex.',
    readOnMedium: 'Чытаць на Medium',
    relatedPrefix: 'Пра open-source бібліятэку',
    items: [
      {
        slug: 'django-openrouter-manage-django',
        desc: 'Як я кірую мадэлямі OpenRouter, ретраямі, fallback і логамі запытаў з Django admin, а не размазваю ID мадэляў па кодзе фіч.',
      },
      {
        slug: 'fastapi-viewsets-soft-deletes',
        desc: 'Што новага ў fastapi-viewsets: soft delete, укладзеныя рэсурсы, пошук і фільтры — ViewSets у стылі DRF без перапісу тых самых пяці эндпоінтаў.',
      },
      {
        slug: 'ai-writes-code-programmers',
        desc: 'Чаму цыкл «распрацоўшчыкам канец» зноў і зноў промахваецца — і што даследаванні кажуць пра рэальную працу праграмістаў.',
      },
      {
        slug: 'shop-admin-fastapi-viewsets',
        desc: 'Разбор адмінкі крамы на CRUD за хвіліны з fastapi-viewsets замест ручных LIST/GET/POST/PATCH/DELETE маршрутаў.',
      },
    ],
  },
  writing: {
    label: 'Публікацыі',
    heading: 'Артыкулы і эсэ',
    sub: 'Пішу пра FastAPI, Django, LLM-інструменты і рэальны вопыт выпуску AI-прадуктаў.',
    readMore: 'Чытаць артыкул',
  },
  contact: {
    label: 'Кантакты',
    heading: 'Давайце створым нешта выключнае',
    text: 'Адкрыты да роляў Tech Lead / AI Engineer у прадуктовых AI-native камандах — і да цікавых калаборацый у open source.',
    cta: 'Напісаць у LinkedIn',
    profilesLabel: 'Мае профілі',
  },
  explore: {
    lead: 'Далей на старонцы: ',
    experience: 'храналогія вопыту працы',
    afterExperience: ', ',
    stack: 'поўны тэхнічны стэк',
    afterStack: ', ',
    openSource: 'open-source бібліятэкі',
    afterOpenSource: ', ',
    projects: 'праекты',
    afterProjects: ' і ',
    writing: 'тэхнічныя артыкулы',
    tail: '.',
  },
  footer: { rights: '© 2026 Alexander Valenchits', built: 'Tech Lead & AI Engineer', also: 'Яшчэ на сайце' },
}

export const translations: Record<Lang, Translation> = { en, ru, be }

interface LangCtx {
  lang: Lang
  t: Translation
}

const LanguageContext = createContext<LangCtx>({ lang: 'en', t: en })

export function LanguageProvider({ children, lang = 'en' }: { children: ReactNode; lang?: Lang }) {
  return <LanguageContext.Provider value={{ lang, t: translations[lang] }}>{children}</LanguageContext.Provider>
}
export const useLang = () => useContext(LanguageContext)
