import { describe, it, expect } from 'vitest'
import { app } from './index.js'

describe('Base Layout & Home Page', () => {
  it('should render GET / with Layout component containing header, main, footer, and CSS link', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')
    
    const html = await res.text()
    expect(html).toContain('<header class="site-header">')
    expect(html).toContain('<main class="site-main">')
    expect(html).toContain('<footer class="site-footer">')
    expect(html).toContain('<link rel="stylesheet" href="/public/css/styles.css"')
    expect(html).toContain('AgentClinic is open for business')
  })

  it('should serve public static assets correctly with responsive media queries', async () => {
    const res = await app.request('/public/css/styles.css')
    expect(res.status).toBe(200)
    const css = await res.text()
    expect(css).toContain('--bg-color')
    expect(css).toContain('@media (max-width: 768px)')
    expect(css).toContain('@media (max-width: 480px)')
  })
})
