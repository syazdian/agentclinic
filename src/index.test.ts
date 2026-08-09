import { describe, it, expect } from 'vitest'
import { app } from './index.js'

describe('GET /', () => {
  it('should return 200 OK with HTML content containing tagline', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')
    const body = await res.text()
    expect(body).toContain('AgentClinic is open for business')
  })
})
