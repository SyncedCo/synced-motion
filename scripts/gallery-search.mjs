import { discover } from './discovery.mjs'
import pkg from '../package.json' with { type: 'json' }
const site = process.env.GALLERY_URL || pkg.homepage
const base = new URL(site)
if (base.protocol !== 'https:' || !base.pathname.endsWith('/') || base.search || base.hash)
  throw Error('Use a public HTTPS directory URL for GALLERY_URL')
await discover({
  dir: 'dist-gallery',
  site,
  name: 'Synced Motion',
  publisher: { name: 'Synced', url: 'https://syncedco.com' },
  image: 'motion.png',
  sitemap: true,
  summary: pkg.description,
  exclude: (route) =>
    route.endsWith('preview.html') || (route.startsWith('/examples/') && route !== '/examples/'),
  about: () => [
    {
      '@type': 'SoftwareSourceCode',
      '@id': base.href + '#library',
      url: base.href,
      name: 'Synced Motion',
      version: pkg.version,
      programmingLanguage: 'JavaScript',
      codeRepository: pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, ''),
    },
  ],
})
