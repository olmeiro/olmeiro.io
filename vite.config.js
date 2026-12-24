import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// En desarrollo, sirve /api/chat con la misma función que usa Vercel en producción.
const apiLocal = (env) => ({
  name: 'api-local',
  configureServer (server) {
    // Solo las claves del chat; sin prefijo VITE_, así nunca llegan al navegador.
    for (const k of ['NVIDIA_API_KEY', 'GROQ_API_KEY', 'NVIDIA_MODEL', 'GROQ_MODEL']) {
      if (env[k]) process.env[k] = env[k]
    }
    server.middlewares.use('/api/chat', async (req, res) => {
      try {
        const { default: handler } = await server.ssrLoadModule('/api/chat.js')
        await handler(req, res)
      } catch (err) {
        console.error(err)
        res.statusCode = 500
        res.end()
      }
    })
  }
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), apiLocal(loadEnv(mode, process.cwd(), ''))]
}))
