import { test } from 'node:test'
import assert from 'node:assert/strict'
import { copyFile, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
import { apply } from '../lib/index.js'

// A file: profile can have just the two bundled entries and host dependencies.
// Import a clean copy so leftover tsc output cannot satisfy a broken bundle.
test('the profile host entry works without private lib subdirectories', async t => {
  const root = await mkdtemp(new URL('../.profile-', import.meta.url))
  t.after(() => rm(root, { recursive: true, force: true }))
  await mkdir(root + '/lib')
  for (const file of ['lib/index.js', 'lib/client.js', 'package.json', 'cordis.patch.yml']) {
    await copyFile(new URL('../' + file, import.meta.url), root + '/' + file)
  }
  const host = await import(root + '/lib/index.js')
  assert.equal(host.name, 'free-web-search')
  assert.equal(typeof host.apply, 'function')
  assert.match(await readFile(root + '/lib/client.js', 'utf8'), /__ModuleLoader__\.load/)
  assert.doesNotMatch(await readFile(root + '/cordis.patch.yml', 'utf8'), /searchProvider:|^- id: web$/m)
})

function mount(config = {}) {
  const tools = new Map()
  const providers = new Map()
  const cleanup = []
  const ctx = {
    effect(fn) { cleanup.push(fn()) },
    inject(keys, mount) { if (keys.every(key => key in ctx)) mount(ctx) },
    logger: { warn() {} },
    tools: { register(tool) {
      assert.ok(!tools.has(tool.name))
      tools.set(tool.name, tool)
      return () => tools.delete(tool.name)
    } },
    web: { registerSearchProvider(provider) {
      providers.set(provider.id, provider)
      return () => providers.delete(provider.id)
    } },
  }
  apply(ctx, config)
  return { tools, providers, dispose() { for (const off of cleanup) off() } }
}

test('DSH owns web_fetch and the default provider, plugin entries release on unload', () => {
  const plugin = mount()
  assert.deepEqual([...plugin.providers.keys()], ['free-web-search'])
  assert.deepEqual([...plugin.tools.keys()].sort(), ['advanced_search', 'free_search_test', 'free_web_fetch', 'platform_search'])
  plugin.dispose()
  assert.equal(plugin.providers.size + plugin.tools.size, 0)
})

test('a live market edit invalidates search results for the old market', async t => {
  let market = 'en-US'
  const plugin = mount({ bingMarket: { get: () => market } })
  const html = await readFile(new URL('./fixtures/bing-serp.html', import.meta.url), 'utf8')
  const seen = []
  t.mock.method(globalThis, 'fetch', async url => {
    seen.push(new URL(url).searchParams.get('mkt'))
    return new Response(html)
  })
  const provider = plugin.providers.get('free-web-search')
  const request = { query: 'deepseek', maxResults: 1 }
  const result = await provider.search(request)
  assert.equal(result.sources.length, 1)
  assert.equal((await provider.search(request))._cache, 'hit')
  market = 'zh-CN'
  assert.equal((await provider.search(request))._cache, 'miss')
  assert.deepEqual(seen, ['en-US', 'zh-CN'])
})

test('cancelled search and fetch do not start a request or fall back', async t => {
  const { tools } = mount()
  const fetch = t.mock.method(globalThis, 'fetch', async () => { throw new Error('unexpected fetch') })
  const exec = { signal: AbortSignal.abort() }
  await assert.rejects(tools.get('advanced_search').execute({ query: 'example' }, exec), { name: 'AbortError' })
  await assert.rejects(tools.get('free_web_fetch').execute({ url: 'https://example.com' }, exec), { name: 'AbortError' })
  assert.equal(fetch.mock.callCount(), 0)
})

test('the bundled client mounts the DSH 0.4 settings page by package name', async () => {
  let client
  const window = { __ModuleLoader__: { load(entry) {
    assert.equal(entry.id, 'dsh-free-web-search')
    client = entry.factory(createRequire(import.meta.url))
  } } }
  runInNewContext(await readFile(new URL('../lib/client.js', import.meta.url), 'utf8'), { window })
  const slots = []
  client.apply({
    slots: {
      inject(name, register) { if (name === 'plugins.bundle.config') register() },
      register(options, view) { slots.push([options.name, options.key, typeof view]) },
    },
    inject() {},
  })
  assert.deepEqual(slots, [['plugins.bundle.config', 'dsh-free-web-search', 'function']])
})
