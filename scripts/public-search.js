// A read-only tool for browsers that support WebMCP. Search locally, never
// forward the question, page URL, cookies or account data to a server.
;(() => {
  const api = navigator.modelContext
  if (!api?.registerTool) return
  const script = document.currentScript
  const inline = script.dataset.pages
  const name = 'search-public-pages'
  let index
  const tool = {
    name,
    description:
      'Find public pages on ' + script.dataset.site + ' by topic. Results include the canonical source URL.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', maxLength: 160 } },
      required: ['query'],
    },
    annotations: { readOnlyHint: true },
    async execute({ query }) {
      const terms = [
        ...new Set(
          String(query ?? '')
            .slice(0, 160)
            .toLowerCase()
            .match(/[\p{L}\p{N}]+/gu) || [],
        ),
      ]
      const result = (text) => ({ content: [{ type: 'text', text }] })
      if (!terms.length) return result('Enter a topic to search.')
      try {
        if (!index) {
          if (inline) index = JSON.parse(inline)
          else {
            const response = await fetch(new URL('public-pages.json', script.src), {
              credentials: 'omit',
              referrerPolicy: 'no-referrer',
              redirect: 'error',
            })
            if (!response.ok) throw Error('Unavailable')
            index = await response.json()
          }
        }
        const answers = index
          .map(({ title, description, url }) => {
            const score = terms.reduce(
              (n, t) =>
                n + (title.toLowerCase().includes(t) ? 4 : description.toLowerCase().includes(t) ? 1 : 0),
              0,
            )
            return { score, title, description, url }
          })
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
        return result(
          answers.map((x) => x.title + '\n' + x.description + '\n' + x.url).join('\n\n') ||
            'No matching public pages.',
        )
      } catch {
        return result('Public page search is unavailable.')
      }
    },
  }
  try {
    api.registerTool(tool)
  } catch {
    return
  }
  if (api.unregisterTool)
    window.addEventListener(
      'pagehide',
      (event) => {
        if (!event.persisted) api.unregisterTool(name)
      },
      { once: true },
    )
})()
