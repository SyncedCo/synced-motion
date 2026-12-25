// Shared by the static Synced sites. Read built HTML so the public guides,
// metadata and discovery endpoints always describe the same build.
import { parse } from 'parse5'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join, relative, dirname } from 'node:path'

const attr = (node, key) => node?.attrs?.find((a) => a.name === key)?.value
const escape = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
function content(n) {
  if (n.nodeName === '#text') return n.value
  if (n.tagName === 'br') return ' '
  if (['style', 'script'].includes(n.tagName)) return ''
  return (n.childNodes || []).map(content).join('')
}
const text = (n) => content(n).replace(/\s+/g, ' ').trim()
function short(value) {
  if (value.length <= 175) return value
  const start = value.slice(0, 168)
  const sentence = start.lastIndexOf('. ')
  return sentence > 80
    ? start.slice(0, sentence + 1)
    : start.replace(/\s+\S*$/, '').replace(/[,.:;]$/, '') + '…'
}
function elements(node, all = []) {
  if (node.tagName) all.push(node)
  for (const child of node.childNodes || []) elements(child, all)
  return all
}
export async function discover({
  dir,
  site,
  name,
  publisher,
  image,
  summary,
  exclude = () => false,
  docs = () => false,
  review = false,
  about = () => [],
  sitemap = false,
}) {
  const base = new URL(site)
  const org = {
    '@type': 'Organization',
    '@id': new URL('/#organization', publisher.url).href,
    name: publisher.name,
    url: publisher.url,
  }
  const web = {
    '@type': 'WebSite',
    '@id': base.href + '#website',
    url: base.href,
    name,
    publisher: { '@id': org['@id'] },
  }
  const pages = []
  const files = (await readdir(dir, { recursive: true })).filter((f) => f.endsWith('.html')).sort()
  for (const file of files) {
    const path = join(dir, file)
    const route = '/' + file.replace(/index\.html$/, '')
    const html = await readFile(path, 'utf8')
    const nodes = elements(parse(html, { sourceCodeLocationInfo: true }))
    const head = nodes.find((n) => n.tagName === 'head')
    if (!head?.sourceCodeLocation?.endTag) throw Error(file + ' has no explicit head')
    const fields = head.childNodes.filter((n) => n.tagName === 'meta')
    const key = (n) => attr(n, 'name') || attr(n, 'property') || ''
    const meta = (k) =>
      attr(
        fields.find((n) => key(n) === k),
        'content',
      )
    const remove = fields.filter((n) => key(n) === 'robots')
    const hidden =
      route === '/404.html' ||
      route === '/404/' ||
      exclude(route) ||
      (!review && /noindex/i.test(meta('robots') || ''))
    const tags = [
      `<meta name="robots" content="${review ? 'noindex,nofollow' : hidden ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">`,
    ]
    if (!hidden) {
      const url = new URL(route.slice(1), base).href
      const title = text(nodes.find((n) => n.tagName === 'title'))
      const heading = nodes.find((n) => n.tagName === 'h1')
      const label = heading ? text(heading) : title
      const article = docs(route)
      const prose =
        nodes.find((n) => attr(n, 'class')?.split(' ').includes('sl-markdown-content')) ||
        nodes.find((n) => n.tagName === 'main')
      const lead =
        prose &&
        elements(prose)
          .filter((n) => n.tagName === 'p')
          .map(text)
          .find(
            (t) =>
              t.length > 32 && !t.endsWith('?') &&
              !/^(Preview this|Try this|Browse |From the terminal|Open |Last updated|Skip to)/i.test(t),
          )
      const sections =
        article && prose
          ? elements(prose)
              .filter((n) => n.tagName === 'h2')
              .slice(0, 3)
              .map((n) => text(n).split('Section titled')[0].trim())
              .filter(Boolean)
          : []
      const intro = lead || meta('description') || summary
      const detail =
        article && intro.length < 54 && sections.length
          ? intro + ' Topics include ' + sections.join(', ') + '.'
          : intro
      const description = article
        ? short(label + ' — ' + detail)
        : meta('description') || lead || summary
      if (!description || !title || !heading) throw Error('Missing page content: ' + file)
      pages.push({ url, title, description, route })
      remove.push(
        ...fields.filter((n) => /^(description$|og:|twitter:)/.test(key(n))),
        ...head.childNodes.filter(
          (n) =>
            attr(n, 'rel') === 'canonical' ||
            attr(n, 'type') === 'application/ld+json' ||
            attr(n, 'title') === 'Site guide',
        ),
      )
      const picture = new URL(image, base).href
      const asset = (fileName) => relative(dirname(path), join(dir, fileName)).replaceAll('\\', '/')
      tags.push(
        `<link rel="manifest" href="${asset('manifest.webmanifest')}">`,
        `<script defer data-site="${escape(name)}" src="${asset('public-search.js')}"></script>`,
      )
      const items = [{ name, item: base.href }]
      if (route !== '/') {
        if (route.startsWith('/docs/') && route !== '/docs/')
          items.push({ name: 'Documentation', item: new URL('docs/', base).href })
        items.push({ name: label, item: url })
      }
      const crumb = {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })),
      }
      const page = {
        '@type': article
          ? 'TechArticle'
          : route === '/playground/'
            ? 'WebPage'
            : route === '/'
              ? 'WebPage'
              : 'CollectionPage',
        '@id': url + '#page',
        url,
        name: title,
        headline: title,
        description,
        inLanguage: 'en-GB',
        isPartOf: { '@id': web['@id'] },
        publisher: { '@id': org['@id'] },
        image: picture,
      }
      if (items.length > 1 && !article) page.breadcrumb = { '@id': crumb['@id'] }
      const entries = about(route, url)
      if (entries.length) page.about = entries.map((entry) => ({ '@id': entry['@id'] }))
      const graph = [org, web, page, ...(items.length > 1 ? [crumb] : []), ...entries]
      tags.push(
        `<link rel="canonical" href="${escape(url)}">`,
        `<link rel="alternate" type="text/plain" title="Site guide" href="${new URL('llms.txt', base).href}">`,
      )
      const values = {
        description,
        'og:type': article ? 'article' : 'website',
        'og:site_name': name,
        'og:title': title,
        'og:url': url,
        'og:locale': 'en_GB',
        'og:description': description,
        'og:image': picture,
        'og:image:alt': name,
        'twitter:card': 'summary_large_image',
        'twitter:title': title,
        'twitter:description': description,
        'twitter:image': picture,
        'twitter:image:alt': name,
      }
      for (const [k, v] of Object.entries(values))
        tags.push(`<meta ${k.startsWith('og:') ? 'property' : 'name'}="${k}" content="${escape(v)}">`)
      tags.push(
        '<script type="application/ld+json">' +
          JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
            '<',
            '\\u003c',
          ) +
          '</script>',
      )
    }
    // Preserve original body, scripts, framework islands and whitespace exactly.
    const end = head.sourceCodeLocation.endTag.startOffset
    let prefix = html.slice(0, end)
    for (const n of [...new Set(remove)].sort(
      (a, b) => b.sourceCodeLocation.startOffset - a.sourceCodeLocation.startOffset,
    )) {
      const { startOffset, endOffset } = n.sourceCodeLocation
      prefix = prefix.slice(0, startOffset) + prefix.slice(endOffset)
    }
    await writeFile(path, prefix + tags.join('\n') + html.slice(end))
  }
  const ordered = pages.sort(
    (a, b) => Number(docs(a.route)) - Number(docs(b.route)) || a.route.length - b.route.length,
  )
  await Promise.all([
    writeFile(
      join(dir, 'public-pages.json'),
      JSON.stringify(ordered.map(({ title, url, description }) => ({ title, url, description }))),
    ),
    writeFile(
      join(dir, 'public-search.js'),
      await readFile(new URL('./public-search.js', import.meta.url)),
    ),
    writeFile(
      join(dir, 'manifest.webmanifest'),
      JSON.stringify({
        name,
        description: summary,
        lang: 'en-GB',
        start_url: './',
        scope: './',
        display: 'browser',
      }),
    ),
  ])
  const guide = [
    '# ' + name,
    '> ' + summary,
    '## Pages',
    ...ordered.map((p) => '- [' + p.title + '](' + p.url + '): ' + p.description),
  ]
  await writeFile(join(dir, 'llms.txt'), guide.join('\n\n') + '\n')
  const map = sitemap ? 'sitemap.xml' : 'sitemap-index.xml'
  if (sitemap)
    await writeFile(
      join(dir, map),
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        ordered.map((p) => '<url><loc>' + escape(p.url) + '</loc></url>').join('') +
        '</urlset>',
    )
  await writeFile(
    join(dir, 'robots.txt'),
    review
      ? 'User-agent: *\nDisallow: /\n'
      : 'User-agent: *\nAllow: /\nSitemap: ' +
          new URL(map, base).href +
          '\n# Site guide: ' +
          new URL('llms.txt', base).href +
          '\n',
  )
  return pages
}
