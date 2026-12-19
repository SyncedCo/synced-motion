// Prove the npm archive works outside this checkout. No links to the source tree.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  constants,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { builtinMotionSpecs } from '../src/recipes/specs.js'

const root = resolve(import.meta.dirname, '..')
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const manifest = json(join(root, 'package.json'))
const lock = json(join(root, 'package-lock.json'))
const [flag, directory] = process.argv.slice(2)
assert(!flag || (flag === '--out' && directory), 'Usage: npm run pack:check -- [--out directory]')
assert.equal(manifest.version, lock.version)
assert.equal(manifest.version, lock.packages[''].version)
assert.equal(manifest.publishConfig.access, 'public')
assert(!manifest.private)
assert.match(manifest.version, /^\d+\.\d+\.\d+$/, 'Do not ship a preview through the stable release workflow')
const npm = (args, cwd = root) =>
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
    cwd,
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
  })
const pack = (...args) => {
  const data = JSON.parse(npm(['pack', '--ignore-scripts', '--json', ...args]))
  // npm 10/11 return an array. npm 12 keys the result by package name.
  const result = data[0] ?? data[manifest.name]
  assert.equal(result.id, manifest.name + '@' + manifest.version)
  return result
}
const cwd = mkdtempSync(join(tmpdir(), 'motion-consumer-'))
try {
  const dry = pack('--dry-run')
  const archive = pack('--pack-destination', cwd)
  assert.deepEqual(archive.files, dry.files)
  const files = new Set(archive.files.map((f) => f.path))
  const required = [
    'README.md',
    'LICENSE',
    'docs/RECIPE-REFERENCE.md',
    'docs/SCENES.md',
    'skills/synced-motion/SKILL.md',
    ...Object.values(manifest.bin),
    ...Object.values(manifest.exports).flatMap((v) => (typeof v === 'string' ? [v] : Object.values(v))),
  ]
  for (const file of required) assert(files.has(file.replace(/^\.\//, '')), 'Missing package file ' + file)
  for (const file of files) {
    assert(
      !/(^|\/)\.|\.(?:tgz|pem|key|log)$|(^|\/)(?:node_modules|test-results|coverage)\//i.test(file),
      'Unexpected file ' + file,
    )
    const body = readFileSync(join(root, file), 'utf8')
    assert(
      !/\/Users\/[^/]+\/|\/Volumes\/|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----|npm_[a-zA-Z0-9]{36,}/.test(
        body,
      ),
      'Private content in ' + file,
    )
    if (file.endsWith('.map')) assert(!json(join(root, file)).sourcesContent, 'Embedded sources in ' + file)
  }
  const path = join(cwd, archive.filename)
  assert.equal(
    'sha512-' + createHash('sha512').update(readFileSync(path)).digest('base64'),
    archive.integrity,
  )
  writeFileSync(join(cwd, 'package.json'), JSON.stringify({ private: true, type: 'module' }))
  const gsap = lock.packages['node_modules/gsap'].version
  npm(
    ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--prefer-offline', path, 'gsap@' + gsap],
    cwd,
  )
  const installed = join(cwd, 'node_modules', manifest.name)
  const pkg = json(join(installed, 'package.json'))
  assert.equal(pkg.version, manifest.version)
  assert.deepEqual(pkg.exports, manifest.exports)
  const cli = join(installed, pkg.bin['synced-motion'])
  const run = (args) =>
    execFileSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 })
  const catalog = JSON.parse(run(['catalog', '--json']))
  const ids = builtinMotionSpecs.map((r) => r.id).sort()
  assert.deepEqual(catalog.recipes.map((r) => r.id).sort(), ids)
  run(['validate'])
  const starters = JSON.parse(run(['add', 'drawer-slide', 'path-launch', '--json'])).recipes
  assert.match(starters[0].markup, /<dialog data-motion-drawer-slide/)
  assert.match(starters[1].markup, /<path data-motion-path/)
  const smoke = `
   import assert from 'node:assert/strict'
   import {createBuiltinMotionRegistry,createMotionRegistry} from '@syncedco/motion'
   import * as recipes from '@syncedco/motion/recipes'
   import {motionPlugins} from '@syncedco/motion/plugins'
   import {createSyncedMotion} from '@syncedco/motion/full'
   const expected=${JSON.stringify(ids)}
   const names=expected.map(id=>id.replace(/-([a-z])/g,(_,letter)=>letter.toUpperCase()))
   for(const [i,name] of names.entries()){
    assert.equal(recipes[name]?.id,expected[i],name)
    assert.equal(typeof recipes[name].setup,'function')
    for(const plugin of recipes[name].dependencies){
     if(!['gsap','ScrollTrigger'].includes(plugin))assert(motionPlugins[plugin],plugin)
    }
   }
   assert.equal(typeof createSyncedMotion,'function')
   assert.deepEqual(createBuiltinMotionRegistry().list().map(r=>r.id).sort(),expected)
   assert.deepEqual(createMotionRegistry(recipes.builtinMotionSpecs,{mode:'runtime'}).list().map(r=>r.id).sort(),expected)
 `
  writeFileSync(join(cwd, 'consumer.mjs'), smoke)
  execFileSync(process.execPath, ['consumer.mjs'], { cwd, stdio: 'inherit' })
  if (directory) {
    mkdirSync(directory, { recursive: true })
    assert.equal(readdirSync(directory).length, 0, 'Use an empty archive destination')
    copyFileSync(path, resolve(directory, archive.filename), constants.COPYFILE_EXCL)
  }
  console.log('Verified', archive.id, files.size, 'files,', ids.length, 'recipes,', archive.integrity)
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
