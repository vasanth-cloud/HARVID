import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { handleAssistant } from './server/assistant.js'

// Runs the assistant API inside the dev server, so `npm run dev` is all you need
const assistantApi = {
  name: 'assistant-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!(await handleAssistant(req, res))) next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), assistantApi],
})
