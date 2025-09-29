import type { Express, Request, Response } from 'express'

import * as fs from 'node:fs/promises'

import { createServer } from 'vite'

import { share } from './share'

const base = process.env.BASE || '/'

export async function development(app: Express) {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base
  })

  app.use(vite.middlewares)
  app.use('*all', async (req: Request, res: Response) => {
    try {
      const url = req.originalUrl.replace(base, '')

      const getTemplate = await fs.readFile('./index.html', 'utf-8')

      const template = await vite.transformIndexHtml(url, getTemplate)

      const render = (await vite.ssrLoadModule('/src/entry-server.ts')).render

      const { stream } = render(url)

      await share(stream, template, res)
    } catch (e) {
      if (e instanceof Error) {
        vite.ssrFixStacktrace(e)
        res.status(500).end(e.stack)
      } else {
        res.status(500).end('Internal Server Error')
      }
    }
  })
}

// async function getTemplateHtml(req:Request, res:Response){
//   const url = req.originalUrl.replace(base, '')
//   const getTemplate = await fs.readFile('./index.html', 'utf-8')
//   const template =  await vite.transformIndexHtml(url, getTemplate)
//   const render = (await vite.ssrLoadModule('/src/entry-server.ts')).render
//
//   return ()=>{}
// }
