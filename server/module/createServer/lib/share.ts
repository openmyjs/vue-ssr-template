import type { Response } from 'express'

export async function share(stream: any, template: string, res: Response) {
  const [htmlStart, htmlEnd] = template.split('<!--app-html-->')

  res.status(200).set({ 'Content-Type': 'text/html' })

  res.write(htmlStart)

  for await (const chunk of stream) {
    if (res.closed) break

    res.write(chunk)
  }

  res.write(htmlEnd)
  res.end()
}
