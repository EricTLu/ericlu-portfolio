// Development-only audit helper. Not included in production bundles.
import axe from 'axe-core'
export function auditBrowser() {
  const run = () => window.setTimeout(async () => {
    const result = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })
    console.info('A11Y_AUDIT ' + JSON.stringify({ path: location.pathname, theme: document.documentElement.dataset.theme, violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), incomplete: result.incomplete.map(v => v.id) }))
  }, 1200)
  window.addEventListener('keydown', event => { if (event.altKey && event.key === 'a') run() })
  run()
}
