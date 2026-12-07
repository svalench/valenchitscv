import assert from 'node:assert/strict'
import { readFile, access, stat } from 'node:fs/promises'

const base = 'https://valenchits.dev'
// Имя снятого продукта собирается так, чтобы исходник не содержал саму строку.
const removedProduct = 'ai' + 'scan'
const fullNames = {
  en: 'Alexander Valenchits',
  ru: 'Александр Валенчиц',
  be: 'Аляксандр Валенчыц',
}
const locales = { en: 'en_US', ru: 'ru_RU', be: 'be_BY' }

for (const [lang, path, name] of [['en', '/', 'Alexander'], ['ru', '/ru/', 'Александр'], ['be', '/be/', 'Аляксандр']]) {
  const html = await readFile(`dist${path}index.html`, 'utf8')
  assert(html.includes(`<html lang="${lang}">`))
  assert(html.includes(`<link rel="canonical" href="${base}${path}"`))
  assert.equal((html.match(/<h1\b/g) || []).length, 1)
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]
  assert(!/</.test(h1), h1)
  const h1Text = h1.replace(/\s+/g, ' ').trim()
  assert.equal(h1Text, fullNames[lang])
  assert(html.includes(name) && html.includes('EchoLang') && html.includes('fastapi-viewsets') && html.includes('django-modelsheet'))
  assert(!html.toLowerCase().includes(removedProduct))
  assert(!html.includes('<div id="root"></div>'))
  assert.equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 4)
  const description = html.match(/<meta name="description" content="([^"]*)"/)[1]
  assert(description.length <= 160, description)
  assert(html.includes(`property="og:locale" content="${locales[lang]}"`))
  assert(html.includes('property="og:site_name" content="Alexander Valenchits"'))
  assert(html.includes('property="og:image:width" content="1200"'))
  assert(html.includes('property="og:image:height" content="630"'))
  assert(html.includes(`${base}/og.jpg`))
  assert(html.includes('name="twitter:card" content="summary_large_image"'))
  assert(html.includes('name="twitter:title"'))
  assert(html.includes('name="twitter:description"'))
  assert(html.includes(`name="twitter:image" content="${base}/og.jpg"`))
  assert(html.includes('name="twitter:image:alt"'))
  const shareAlt = {
    en: 'Share card: Alexander Valenchits, Python backend tech lead and AI engineer',
    ru: 'Карточка для соцсетей: Александр Валенчиц, Python backend tech lead и AI-инженер',
    be: 'Картка для сацсетак: Аляксандр Валенчыц, Python backend tech lead і AI-інжынер',
  }[lang]
  const heroAlt = {
    en: 'Selfie of Alexander Valenchits in sunglasses above the clouds',
    ru: 'Селфи Александра Валенчица в солнцезащитных очках над облаками',
    be: 'Сэлфі Аляксандра Валенчыца ў сонцаахоўных акулярах над аблокамі',
  }[lang]
  assert(html.includes(`content="${shareAlt}"`))
  assert(html.includes(`alt="${heroAlt}"`))
  assert(heroAlt !== h1Text)
  assert(html.includes('loading="eager"'))
  assert(html.includes('loading="lazy"'))
  assert(html.includes('decoding="async"'))
  assert(html.includes('fetchpriority="high"'))
  assert(!html.includes('fetchPriority='))
  assert(html.includes('width="1000"'))
  assert(html.includes('width="900"'))
  assert(html.includes('<strong>'))
  assert(!html.includes('style='))
  assert(html.includes('class="ym-pixel"'))
  assert(html.includes('<style>'))
  assert(!html.includes('rel="stylesheet"'))
  assert(html.includes('font-display:swap') || html.includes('font-display: swap'))
  assert(html.includes('rel="preconnect" href="https://www.googletagmanager.com"'))
  assert(html.includes('rel="preconnect" href="https://mc.yandex.ru"'))
  assert(html.includes('G-YJDQT6G7KG'))
  assert(!html.includes('src="https://www.googletagmanager.com/gtag/js'))
  assert(!html.includes('GTM-'))
  assert(!/href="http:\/\//.test(html))
  assert(html.includes(`<link rel="alternate" hreflang="x-default" href="${base}/" />`))
  assert(html.includes(`<link rel="alternate" hreflang="en" href="${base}/" />`))
  assert.equal((html.match(/hreflang="x-default"/g) || []).length, 1)
  assert(html.includes('href="#experience"'))
  assert(html.includes('href="#opensource"'))
  assert(html.includes('href="#projects"'))
  assert(html.includes('href="#articles"'))
  assert(html.includes('href="#writing"'))
  if (lang !== 'en') assert(html.includes('English version of this page'))
  if (lang !== 'ru') assert(html.includes('Русская версия этой страницы'))
  if (lang !== 'be') assert(html.includes('Беларуская версія гэтай старонкі'))
  assert(html.includes('rel="manifest"'))
  assert(!html.includes('fonts.googleapis.com'))
  assert(html.includes('/img/hero-500.avif'))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.equal(schema.mainEntity['@type'], 'Person')
  assert.equal(schema.mainEntity.address.addressLocality, 'Minsk')
  assert.equal(schema.mainEntity.worksFor.name, 'Alusoft')
  assert(schema.mainEntity.knowsAbout.includes('Django'))
  assert(schema.mainEntity.sameAs.includes('https://medium.com/@chitsalex'))
  assert(schema.mainEntity.sameAs.includes('https://echolang.io'))
  assert(!schema.mainEntity.sameAs.some((url) => url.toLowerCase().includes(removedProduct)))
  assert(schema.mainEntity.alternateName.includes('Aliaksandr Valenchits'))
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]))
  const website = blocks.find((block) => block['@type'] === 'WebSite')
  assert.equal(website['@id'], `${base}/#website`)
  assert.equal(website.publisher['@id'], `${base}/#person`)
  const software = blocks.filter((block) => block['@type'] === 'SoftwareSourceCode')
  assert.equal(software.length, 5)
  assert(software.some((block) => block.name === 'django-openrouter' && block.downloadUrl.includes('pypi.org')))
  const articlesList = blocks.find((block) => block['@type'] === 'ItemList' && block['@id'] === `${base}/#articles`)
  assert(articlesList)
  assert.equal(articlesList.itemListElement.length, 4)
  const blogPosts = blocks.filter((block) => block['@type'] === 'BlogPosting')
  assert.equal(blogPosts.length, 4)
  assert(blogPosts.every((block) => block.author['@id'] === `${base}/#person` && block.datePublished))
  for (const match of html.matchAll(/(?:src|href|srcset|imagesrcset)="([^"]+)"/g)) {
    for (const part of match[1].split(',')) {
      const url = part.trim().split(/\s+/)[0]
      if (url.startsWith('/assets/') || url.startsWith('/img/')) await access(`dist${url}`)
    }
  }
}

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const robots = await readFile('dist/robots.txt', 'utf8')
assert(robots.includes(`Sitemap: ${base}/sitemap.xml`))
assert(robots.includes(`# llms.txt: ${base}/llms.txt`))
assert(robots.includes(`# llms-full.txt: ${base}/llms-full.txt`))
const llms = await readFile('dist/llms.txt', 'utf8')
const llmsFull = await readFile('dist/llms-full.txt', 'utf8')
assert.equal(llms, await readFile('public/llms.txt', 'utf8'))
assert.equal(llmsFull, await readFile('public/llms-full.txt', 'utf8'))
assert.equal(llms.split('\n')[0], '# Alexander Valenchits')
assert(llms.includes('> Python Django / FastAPI developer. Backend Tech Lead in Minsk, remote. LLM, RAG and PyPI open-source author.'))
assert(llms.includes('## English\n\n- [Alexander Valenchits](https://valenchits.dev/):'))
assert(llms.includes('## Russian\n\n- [Александр Валенчиц](https://valenchits.dev/ru/):'))
assert(llms.includes('## Belarusian\n\n- [Аляксандр Валенчыц](https://valenchits.dev/be/):'))
assert(llms.includes('## Find me on\n'))
assert(llms.includes('## Open Source\n'))
assert(llms.includes('## Projects\n'))
assert(llms.includes('## Articles\n'))
assert(llms.includes('## Writing\n'))
assert(llms.includes('## Optional\n'))
for (const url of [
  'https://github.com/svalench',
  'https://www.linkedin.com/in/valenchits/',
  'https://dev.to/valenchits',
  'https://medium.com/@chitsalex',
  'https://wellfound.com/u/valenchits',
  'https://hirify.me/valenchits',
  'https://echolang.io',
  'https://github.com/svalench/fastapi_viewsets',
  'https://github.com/svalench/django-modelsheet',
  'https://github.com/svalench/django-openrouter',
  'https://github.com/svalench/django_graph_search',
  'https://github.com/svalench/llm-cache-router',
  'https://medium.com/@chitsalex/i-built-django-openrouter-to-make-ai-features-easier-to-manage-in-django-b5867ebe8323',
  'https://medium.com/@chitsalex/i-improved-fastapi-viewsets-soft-deletes-nested-resources-search-and-filters-all-in-one-class-9efd238d0e14',
  'https://medium.com/@chitsalex/ai-writes-code-now-so-what-do-we-still-need-programmers-for-9bef70ff467e',
  'https://medium.com/@chitsalex/building-a-shop-admin-panel-crud-in-minutes-with-fastapi-viewsets-23d23bdcd6b1',
  `${base}/llms-full.txt`,
]) {
  assert(llms.includes(`](${url})`), url)
}
assert(llmsFull.startsWith('# Alexander Valenchits\n'))
assert(llmsFull.includes('> Python Django / FastAPI developer. Backend Tech Lead in Minsk, remote. LLM, RAG and PyPI open-source author.'))
assert(llmsFull.includes('Python Django / FastAPI developer and backend developer, Minsk, Belarus, remote.'))
assert(!llmsFull.includes(`${base}/llms-full.txt`))
assert(!`${llms}\n${llmsFull}\n${sitemap}`.toLowerCase().includes(removedProduct))
assert.equal((sitemap.match(/<loc>/g) || []).length, 3)
assert(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'))
assert(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap))
assert.equal((sitemap.match(/hreflang="x-default" href="https:\/\/valenchits\.dev\/"/g) || []).length, 3)
const notFound = await readFile('dist/404.html', 'utf8')
assert(notFound.includes('noindex'))
assert(notFound.includes('href="https://valenchits.dev/ru/"'))
for (const file of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest', 'og.jpg']) {
  await access(`dist/${file}`)
}
assert((await stat('dist/og.jpg')).size < 150 * 1024)
console.log('PASS: three prerendered locales, headings, projects, canonical, hreflang, JSON-LD, assets, robots, sitemap, llms.txt and 404 metadata')
