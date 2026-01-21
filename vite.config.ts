import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

function anthropicProxy(): Plugin {
  let anthropicKey: string | undefined

  return {
    name: 'anthropic-proxy',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '')
      anthropicKey = env.VITE_ANTHROPIC_API_KEY
    },
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method not allowed')
          return
        }

        if (!anthropicKey) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Anthropic API key not configured' }))
          return
        }

        let body = ''
        for await (const chunk of req) {
          body += chunk
        }

        try {
          const { action, content, tags } = JSON.parse(body)

          let prompt = ''
          let maxTokens = 1024

          switch (action) {
            case 'summarize':
              prompt = `Tiivistä seuraava teksti 2-3 lauseeseen suomeksi. Ole ytimekäs mutta säilytä oleellinen sisältö.\n\nTeksti:\n${content}\n\nTiivistelmä:`
              maxTokens = 200
              break
            case 'continue':
              prompt = `Jatka seuraavaa tekstiä luonnollisesti suomeksi. Kirjoita 2-4 lausetta jotka sopivat kontekstiin.\n\nTeksti:\n${content}\n\nJatko:`
              maxTokens = 300
              break
            case 'improve':
              prompt = `Paranna seuraavan tekstin kirjoitusasua suomeksi. Korjaa kielioppivirheet, paranna sanavalikoimaa ja tee tekstistä sujuvampaa. Palauta vain parannettu teksti.\n\nAlkuperäinen teksti:\n${content}\n\nParannettu teksti:`
              maxTokens = 1500
              break
            case 'suggest-tags':
              prompt = `Analysoi seuraava muistiinpano ja ehdota 3-5 relevanttia tagia. Palauta tagit pilkulla erotettuna, pienillä kirjaimilla, ilman #-merkkiä.${tags?.length ? ` Älä ehdota näitä jo käytössä olevia tageja: ${tags.join(', ')}` : ''}\n\nMuistiinpano:\n${content}\n\nTagit:`
              maxTokens = 100
              break
            default:
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Unknown action' }))
              return
          }

          const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': anthropicKey,
              'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
              model: 'claude-sonnet-4-20250514',
              max_tokens: maxTokens,
              messages: [{ role: 'user', content: prompt }],
            }),
          })

          if (!response.ok) {
            const error = await response.text()
            res.statusCode = response.status
            res.end(JSON.stringify({ error }))
            return
          }

          const data = await response.json() as { content: Array<{ text: string }> }
          const result = data.content[0]?.text || ''

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ result }))
        } catch (error) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: String(error) }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), anthropicProxy()],
})
