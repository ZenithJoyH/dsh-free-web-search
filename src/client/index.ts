// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Context = any
import { FreeSearchTab, ENGINES, bridgeDescribe, bridgeMutate, findView } from './FreeSearchCard.js'

export const inject = ['slots'] as const

export function apply(ctx: Context) {
  // DSH 0.4 renders a third-party bundle's own page by package name.
  ctx.slots.inject('plugins.bundle.config', () =>
    ctx.slots.register({ name: 'plugins.bundle.config', key: 'dsh-free-web-search' }, FreeSearchTab),
  )

  // Older profiles declare a separate tab in Settings.
  ctx.slots.inject('settings.plugins.tab', () =>
    ctx.slots.register(
      {
        name: 'settings.plugins.tab',
        id: 'free-web-search',
        order: 120,
        label: () => 'Free Web Search',
        inject: () => ({}),
      },
      FreeSearchTab,
    ),
  )

  ctx.inject(['commandUi'], (sctx: Context) => {
    const command = sctx.get('commandUi')
    sctx.effect(() => {
      const dispose = command.register({
        name: 'free-search-engine',
        description: () => 'Switch web search engine',
        available: () => true,
        ui: {
          kind: 'popupSelect',
          options: async () => {
            const result = await bridgeDescribe()
            const view = result.ok ? findView(result.value?.namespaces ?? []) : undefined
            const current = (view?.value as Record<string, unknown> | undefined)?.provider as string ?? 'bing'
            return ENGINES.map(e => ({
              id: e.id,
              label: `${e.label}${e.badge === 'FREE' ? ' · Free' : ' · API Key'}`,
              detail: e.id === current ? 'current' : undefined,
              active: e.id === current,
            }))
          },
          onSelect: async (option: { id: string }) => {
            const current = await bridgeDescribe()
            const view = current.ok ? findView(current.value?.namespaces ?? []) : undefined
            if (!view || !current.value?.writable) return 'Web search settings are unavailable; nothing was changed.'
            const result = await bridgeMutate({ ns: view.ns, expectedRevision: view.revision, ops: [{ op: 'set', path: ['provider'], value: option.id }] })
            if (!result.ok) return result.message ?? result.code ?? 'Could not save the web search engine.'
            // Preserve the reliability of the default web_search tool: this
            // provider must not join DSH's native provider choosing automatically.
            return `Saved ${option.id} in Free Web Search. Built-in web_search still uses the DSH Web provider selection; configure or disable the native web search provider separately.`
          },
        },
      })
      return dispose
    }, 'free-web-search: /free-search-engine command')
  })
}
