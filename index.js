import { readFileSync } from 'node:fs'

export function apply(ctx) {
  ctx.inject(['webServer'], webCtx => {
    for (const file of ['grove.webp', 'leaf.webp']) {
      const bytes = readFileSync(new URL('./assets/' + file, import.meta.url))
      webCtx.effect(() => webCtx.webServer.register({
        kind: 'exact',
        path: '/skin-assets/dsh-ginkgo-theme/' + file,
        handler(req, res) {
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.writeHead(405, { Allow: 'GET, HEAD' }).end()
            return
          }
          res.writeHead(200, {
            'Content-Type': 'image/webp',
            'Content-Length': bytes.length,
            'Cache-Control': 'public, max-age=3600',
            'X-Content-Type-Options': 'nosniff',
          })
          res.end(req.method === 'HEAD' ? undefined : bytes)
        },
      }), 'ginkgo artwork: ' + file)
    }
  })
}
