import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

function localCmsPlugin(): Plugin {
  const publicDir = path.resolve(process.cwd(), 'public')
  const dataFile = path.join(publicDir, 'data', 'site_content.json')
  const backupFile = path.join(publicDir, 'data', 'site_content_backup.json')
  const uploadsDir = path.join(publicDir, 'uploads')
  const lecasuDir = path.join(publicDir, 'lecasu')

  const sendJson = (res: any, status: number, payload: unknown) => {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(payload))
  }

  const readBodyBuffer = (req: any): Promise<Buffer> =>
    new Promise((resolve, reject) => {
      const chunks: Buffer[] = []
      req.on('data', (chunk: Buffer) => chunks.push(chunk))
      req.on('end', () => resolve(Buffer.concat(chunks)))
      req.on('error', reject)
    })

  return {
    name: 'lecasu-local-cms',
    configureServer(server) {
      server.middlewares.use('/api/cms.php', async (req, res, next) => {
        try {
          const urlObj = new URL(req.url || '', 'http://localhost')
          const action = urlObj.searchParams.get('action') || ''

          if (req.method === 'OPTIONS') {
            res.statusCode = 200
            res.end()
            return
          }

          if (action === 'get_content') {
            if (!fs.existsSync(dataFile)) {
              return sendJson(res, 404, { success: false, message: 'site_content.json não encontrado' })
            }
            const raw = fs.readFileSync(dataFile, 'utf-8')
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.setHeader('Cache-Control', 'no-store')
            res.end(raw)
            return
          }

          if (action === 'login' && req.method === 'POST') {
            const raw = (await readBodyBuffer(req)).toString('utf-8')
            const body = JSON.parse(raw || '{}')
            const user = (body.username || '').trim()
            if (user === 'admin' || user === 'admin@lecasu.co.mz') {
              return sendJson(res, 200, {
                success: true,
                message: 'Login efectuado com sucesso (Modo Local)',
                token: 'local_dev_token_' + Date.now(),
                user
              })
            }
            return sendJson(res, 401, { success: false, message: 'Utilizador ou palavra-passe incorretos' })
          }

          if (action === 'save_content' && req.method === 'POST') {
            const raw = (await readBodyBuffer(req)).toString('utf-8')
            const parsed = JSON.parse(raw)
            if (!parsed || typeof parsed !== 'object') {
              return sendJson(res, 400, { success: false, message: 'Conteúdo JSON inválido' })
            }
            fs.mkdirSync(path.dirname(dataFile), { recursive: true })
            if (fs.existsSync(dataFile)) {
              fs.copyFileSync(dataFile, backupFile)
            }
            fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2), 'utf-8')
            return sendJson(res, 200, { success: true, message: 'Conteúdo guardado em site_content.json' })
          }

          if (action === 'upload_image' && req.method === 'POST') {
            const contentType = req.headers['content-type'] || ''
            const bodyBuf = await readBodyBuffer(req)
            fs.mkdirSync(uploadsDir, { recursive: true })

            if (contentType.includes('application/json')) {
              const { filename, dataUrl } = JSON.parse(bodyBuf.toString('utf-8'))
              const match = /^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/.exec(dataUrl || '')
              if (!match) {
                return sendJson(res, 400, { success: false, message: 'Imagem inválida' })
              }
              const ext = match[1] === 'jpeg' ? 'jpg' : match[1].replace('+xml', '')
              const base = (filename || 'image').replace(/[^a-zA-Z0-9_-]/g, '-').replace(/\.[^.]+$/, '')
              const finalName = `${base}-${Date.now()}.${ext}`
              fs.writeFileSync(path.join(uploadsDir, finalName), Buffer.from(match[2], 'base64'))
              return sendJson(res, 200, { success: true, url: `/uploads/${finalName}` })
            }

            const boundaryMatch = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType)
            if (!boundaryMatch) {
              return sendJson(res, 400, { success: false, message: 'Multipart boundary ausente' })
            }
            const boundary = '--' + (boundaryMatch[1] || boundaryMatch[2])
            const headerEndMarker = Buffer.from('\r\n\r\n')
            const firstIdx = bodyBuf.indexOf(boundary)
            const hdrStart = bodyBuf.indexOf('\r\n', firstIdx) + 2
            const hdrEnd = bodyBuf.indexOf(headerEndMarker, hdrStart)
            if (hdrStart < 2 || hdrEnd === -1) {
              return sendJson(res, 400, { success: false, message: 'Formato multipart inválido' })
            }
            const headersStr = bodyBuf.slice(hdrStart, hdrEnd).toString('utf-8')
            const fileNameMatch = /filename="([^"]+)"/i.exec(headersStr)
            const origName = fileNameMatch ? fileNameMatch[1] : 'upload.jpg'
            const dataStart = hdrEnd + 4
            const nextBoundaryIdx = bodyBuf.indexOf('\r\n' + boundary, dataStart)
            const fileBuf = bodyBuf.slice(dataStart, nextBoundaryIdx > -1 ? nextBoundaryIdx : bodyBuf.length)

            const ext = path.extname(origName).toLowerCase() || '.jpg'
            const cleanBase = path.basename(origName, ext).replace(/[^a-zA-Z0-9_-]/g, '-') || 'img'
            const finalName = `${cleanBase}-${Date.now()}${ext}`
            fs.writeFileSync(path.join(uploadsDir, finalName), fileBuf)
            return sendJson(res, 200, { success: true, url: `/uploads/${finalName}` })
          }

          if (action === 'list_media') {
            const allowed = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'])
            const items: { url: string; name: string; folder: 'uploads' | 'lecasu'; size: number }[] = []

            if (fs.existsSync(uploadsDir)) {
              for (const f of fs.readdirSync(uploadsDir)) {
                const ext = path.extname(f).toLowerCase()
                if (!allowed.has(ext)) continue
                const st = fs.statSync(path.join(uploadsDir, f))
                if (st.isFile()) {
                  items.push({ url: `/uploads/${f}`, name: f, folder: 'uploads', size: st.size })
                }
              }
            }
            if (fs.existsSync(lecasuDir)) {
              for (const f of fs.readdirSync(lecasuDir)) {
                const ext = path.extname(f).toLowerCase()
                if (!allowed.has(ext)) continue
                const st = fs.statSync(path.join(lecasuDir, f))
                if (st.isFile()) {
                  items.push({ url: `/lecasu/${f}`, name: f, folder: 'lecasu', size: st.size })
                }
              }
            }
            return sendJson(res, 200, { success: true, items })
          }

          if (action === 'delete_media' && req.method === 'POST') {
            const raw = (await readBodyBuffer(req)).toString('utf-8')
            const { url } = JSON.parse(raw || '{}')
            if (typeof url === 'string' && url.startsWith('/uploads/')) {
              const target = path.join(uploadsDir, path.basename(url))
              if (fs.existsSync(target)) {
                fs.unlinkSync(target)
                return sendJson(res, 200, { success: true })
              }
            }
            return sendJson(res, 400, { success: false, message: 'Apenas imagens em /uploads/ podem ser removidas' })
          }

          next()
        } catch (err: any) {
          sendJson(res, 500, { success: false, message: err?.message || 'Erro interno no servidor local' })
        }
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localCmsPlugin(),
  ],
})
