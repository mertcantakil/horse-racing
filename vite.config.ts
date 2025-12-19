import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { generateHorses, generateProgram } from './src/api/mockData'

// Mock API middleware plugin
function mockApiPlugin(): Plugin {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // Only handle /api routes
        if (!req.url?.startsWith('/api')) {
          return next()
        }

        console.log('[Mock API] Request:', req.method, req.url)

        // CORS headers
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
        
        if (req.method === 'OPTIONS') {
          res.statusCode = 200
          res.end()
          return
        }

        // Handle GET /api/horses
        if (req.url.startsWith('/api/horses') && req.method === 'GET') {
          setTimeout(async () => {
            try {
              const url = new URL(req.url, `http://${req.headers.host}`)
              const seedParam = url.searchParams.get('seed')
              const seed = seedParam ? parseInt(seedParam, 10) : undefined

              console.log('[Mock API] Generating horses with seed:', seed)

              const horses = generateHorses(seed)

              console.log('[Mock API] Generated', horses.length, 'horses')

              res.setHeader('Content-Type', 'application/json')
              res.statusCode = 200
              res.end(JSON.stringify(horses))
            } catch (error) {
              console.error('[Mock API] Error:', error)
              res.statusCode = 500
              res.end(JSON.stringify({ error: 'Internal server error' }))
            }
          }, 300)
          return
        }

        // Handle POST /api/program
        if (req.url === '/api/program' && req.method === 'POST') {
          let body = ''
          req.on('data', chunk => {
            body += chunk.toString()
          })

          req.on('end', () => {
            setTimeout(async () => {
              try {
                const requestData = JSON.parse(body)
                const { horseIds, seed } = requestData

                console.log('[Mock API] Generating program with', horseIds.length, 'horses, seed:', seed)

                const allHorses = generateHorses(seed)
                const rounds = generateProgram(horseIds, allHorses, seed)

                console.log('[Mock API] Generated', rounds.length, 'rounds')

                res.setHeader('Content-Type', 'application/json')
                res.statusCode = 200
                res.end(JSON.stringify(rounds))
              } catch (error) {
                console.error('[Mock API] Error parsing request:', error)
                res.statusCode = 400
                res.end(JSON.stringify({ error: 'Invalid request body' }))
              }
            }, 500)
          })
          return
        }

        // 404 for unknown API routes
        console.log('[Mock API] 404 - Unknown route:', req.url)
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'Not found' }))
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mockApiPlugin()],
})
