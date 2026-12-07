export const links = {
  github: 'https://github.com/svalench',
  linkedin: 'https://www.linkedin.com/in/valenchits/',
  devto: 'https://dev.to/valenchits',
  medium: 'https://medium.com/@chitsalex',
  wellfound: 'https://wellfound.com/u/valenchits',
  hirify: 'https://hirify.me/valenchits',
}

export const profile = {
  email: 'valenchits@icloud.com',
  jobTitle: 'Python Backend Tech Lead & AI Engineer',
  worksFor: 'Alusoft',
  addressLocality: 'Minsk',
  addressCountry: 'BY',
  knowsAbout: ['Python', 'Django', 'FastAPI', 'LLM', 'RAG', 'PostgreSQL', 'Docker'],
  projects: [
    'https://echolang.io',
    'https://github.com/svalench/fastapi_viewsets',
    'https://github.com/svalench/django-modelsheet',
    'https://github.com/svalench/django-openrouter',
    'https://github.com/svalench/django_graph_search',
    'https://github.com/svalench/llm-cache-router',
  ],
}

/** Опубликованные библиотеки (PyPI); звёзды и версии — снимок на 2026-12-06, обновлять вручную. */
export interface OpenSourceMeta {
  name: string
  url: string
  pypi: string
  language: string
  version: string
  stars: number
  license: string
}

export const openSourceLibraries: OpenSourceMeta[] = [
  {
    name: 'fastapi-viewsets',
    url: 'https://github.com/svalench/fastapi_viewsets',
    pypi: 'https://pypi.org/project/fastapi-viewsets/',
    language: 'Python · FastAPI',
    version: '1.8.0',
    stars: 4,
    license: 'MIT',
  },
  {
    name: 'django-graph-search',
    url: 'https://github.com/svalench/django_graph_search',
    pypi: 'https://pypi.org/project/django-graph-search/',
    language: 'Python · Django',
    version: '0.3.7',
    stars: 3,
    license: 'MIT',
  },
  {
    name: 'llm-cache-router',
    url: 'https://github.com/svalench/llm-cache-router',
    pypi: 'https://pypi.org/project/llm-cache-router/',
    language: 'Python · async',
    version: '0.3.2',
    stars: 3,
    license: 'MIT',
  },
  {
    name: 'django-openrouter',
    url: 'https://github.com/svalench/django-openrouter',
    pypi: 'https://pypi.org/project/django-openrouter/',
    language: 'Python · Django',
    version: '0.7.1',
    stars: 1,
    license: 'MIT',
  },
  {
    name: 'django-modelsheet',
    url: 'https://github.com/svalench/django-modelsheet',
    pypi: 'https://pypi.org/project/django-modelsheet/',
    language: 'Python · Django',
    version: '0.5.1',
    stars: 0,
    license: 'MIT',
  },
]

export interface ProjectMeta {
  name: string
  url: string
  product?: string
  language: string
  featured?: boolean
}

/** Продукты и инструменты (не PyPI-библиотеки из openSourceLibraries). */
export const projectsMeta: ProjectMeta[] = [
  { name: 'EchoLang', url: 'https://echolang.io/', product: 'iOS App', language: 'Swift · iOS', featured: true },
  { name: 'testcaseer', url: 'https://github.com/svalench/testcaseer', language: 'Python' },
]

/** Medium-публикации для секции Articles (метаданные из RSS @chitsalex, 2026-12-07). */
export interface MediumArticleMeta {
  slug: string
  title: string
  url: string
  datePublished: string
  dateLabel: string
  relatedLibrary?: string
}

export const mediumArticles: MediumArticleMeta[] = [
  {
    slug: 'django-openrouter-manage-django',
    title: 'I Built django-openrouter to Make AI Features Easier to Manage in Django',
    url: 'https://medium.com/@chitsalex/i-built-django-openrouter-to-make-ai-features-easier-to-manage-in-django-b5867ebe8323',
    datePublished: '2026-12-05',
    dateLabel: 'Dec 2026',
    relatedLibrary: 'django-openrouter',
  },
  {
    slug: 'fastapi-viewsets-soft-deletes',
    title: 'I improved fastapi-viewsets: soft deletes, nested resources, search, and filters — all in one class',
    url: 'https://medium.com/@chitsalex/i-improved-fastapi-viewsets-soft-deletes-nested-resources-search-and-filters-all-in-one-class-9efd238d0e14',
    datePublished: '2026-11-05',
    dateLabel: 'Nov 2026',
    relatedLibrary: 'fastapi-viewsets',
  },
  {
    slug: 'ai-writes-code-programmers',
    title: 'AI Writes Code Now. So What Do We Still Need Programmers For?',
    url: 'https://medium.com/@chitsalex/ai-writes-code-now-so-what-do-we-still-need-programmers-for-9bef70ff467e',
    datePublished: '2026-09-13',
    dateLabel: 'Sep 2026',
  },
  {
    slug: 'shop-admin-fastapi-viewsets',
    title: 'Building a Shop Admin Panel CRUD in Minutes with fastapi-viewsets',
    url: 'https://medium.com/@chitsalex/building-a-shop-admin-panel-crud-in-minutes-with-fastapi-viewsets-23d23bdcd6b1',
    datePublished: '2026-06-28',
    dateLabel: 'Jun 2026',
    relatedLibrary: 'fastapi-viewsets',
  },
]

export interface Article {
  title: string
  url: string
  source: 'Medium' | 'dev.to'
  date: string
}

export const articles: Article[] = [
  {
    title: 'fastapi-viewsets vs fastapi-crudrouter: Which CRUD Generator Should You Pick in 2026?',
    url: 'https://medium.com/@chitsalex/fastapi-viewsets-vs-fastapi-crudrouter-which-crud-generator-should-you-pick-in-2026-af5dda530f7c',
    source: 'Medium',
    date: 'Aug 2026',
  },
  {
    title: 'Building a Shop Admin Panel CRUD in Minutes with fastapi-viewsets',
    url: 'https://medium.com/@chitsalex/building-a-shop-admin-panel-crud-in-minutes-with-fastapi-viewsets-23d23bdcd6b1',
    source: 'Medium',
    date: 'Jun 2026',
  },
  {
    title: 'Add Semantic Search + RAG to Any Django App in 5 Minutes (No Migrations)',
    url: 'https://medium.com/@chitsalex/your-django-app-has-years-of-data-heres-how-to-make-ai-agents-actually-use-it-f6f68eb45b9c',
    source: 'Medium',
    date: 'Jun 2026',
  },
  {
    title: "We Shipped an MVP With Vibe-Coding. Here's What Nobody Tells You About the Aftermath",
    url: 'https://dev.to/valenchits/we-shipped-an-mvp-with-vibe-coding-heres-what-nobody-tells-you-about-the-aftermath-3lml',
    source: 'dev.to',
    date: 'Apr 2026',
  },
  {
    title: 'Stop Writing CRUD Boilerplate for FastAPI — Use ViewSets Instead',
    url: 'https://dev.to/valenchits/stop-writing-crud-boilerplate-for-fastapi-use-viewsets-instead-54ek',
    source: 'dev.to',
    date: 'Apr 2026',
  },
]