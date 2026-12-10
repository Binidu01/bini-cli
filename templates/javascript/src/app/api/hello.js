import { Hono } from 'hono'

const app = new Hono().basePath('/api')

app.all('/hello', (c) =>
  c.json({
    message: 'Hello from Bini.js!',
    timestamp: new Date().toISOString(),
    method: c.req.method,
  })
)

export default app