import express from 'express'

import { createServer } from './module/createServer/index'

const port = process.env.PORT || 5173

const app = express()

createServer(app).then()

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`)
})
