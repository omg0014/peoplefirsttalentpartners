import { Readable } from 'node:stream'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

/**
 * Local stand-in for Vercel's /api/submit function, so `npm run dev` and
 * `npm run preview` can send real form emails. Reads GMAIL_USER and
 * GMAIL_APP_PASSWORD from .env.local (git-ignored). On Vercel the function in
 * api/submit.js runs directly and this plugin is not used.
 */
function localApi(mode) {
  const handle = (server) => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
    server.middlewares.use('/api/submit', async (req, res) => {
      try {
        const { POST } = await import('./api/submit.js')
        const request = new Request(`http://localhost${req.originalUrl}`, {
          method: req.method,
          headers: req.headers,
          body: req.method === 'POST' ? Readable.toWeb(req) : undefined,
          duplex: 'half',
        })
        const response = req.method === 'POST' ? await POST(request) : Response.json({ ok: false }, { status: 405 })
        res.statusCode = response.status
        response.headers.forEach((v, k) => res.setHeader(k, v))
        res.end(Buffer.from(await response.arrayBuffer()))
      } catch (err) {
        console.error(err)
        res.statusCode = 500
        res.end('{"ok":false,"status":"error"}')
      }
    })
  }
  return { name: 'local-api', configureServer: handle, configurePreviewServer: handle }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localApi(mode)],
}))
