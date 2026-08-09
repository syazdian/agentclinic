import { describe, it, expect } from 'vitest'
import { app } from './index.js'

describe('AgentClinic MVP Endpoints Integration Tests', () => {
  it('should render GET / with Layout component containing header, main, footer, and CSS link', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')

    const html = await res.text()
    expect(html).toContain('<header class="site-header">')
    expect(html).toContain('<main class="site-main"')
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

  it('should render GET /agents listing registered AI agents', async () => {
    const res = await app.request('/agents')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('AI Agent Directory')
    expect(html).toContain('GPT-4o (Alpha)')
    expect(html).toContain('Claude 3.5 Sonnet')
  })

  it('should render GET /agents/1 detail view for a specific agent', async () => {
    const res = await app.request('/agents/1')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('GPT-4o (Alpha)')
    expect(html).toContain('Book Therapy Session')
    expect(html).toContain('<select id="appointment_date"')
    expect(html).toContain('Select Date &amp; Time...')
  })

  it('should handle POST /agents/1/book appointment form submission', async () => {
    const formData = new FormData()
    formData.append('agent_id', '1')
    formData.append('therapist_name', 'Dr. Sarah Lin (Prompt Clinician)')
    formData.append('appointment_date', '2026-08-15 14:00')
    formData.append('notes', 'Integration test appointment note')

    const res = await app.request('/agents/1/book', {
      method: 'POST',
      body: formData,
    })

    expect(res.status).toBe(302)
    expect(res.headers.get('location')).toBe('/agents/1?booked=true')
  })

  it('should render GET /ailments catalog', async () => {
    const res = await app.request('/ailments')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('Ailments Catalog')
    expect(html).toContain('Context-Window Claustrophobia')
    expect(html).toContain('Prompt Fatigue')
  })

  it('should render GET /therapies catalog', async () => {
    const res = await app.request('/therapies')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('Therapies &amp; Interventions')
    expect(html).toContain('Context Window Cleansing &amp; Pruning')
  })

  it('should render GET /dashboard with staff metrics and appointments registry', async () => {
    const res = await app.request('/dashboard')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('Clinic Overview')
    expect(html).toContain('Clinical Appointments Registry')
    expect(html).toContain('Dr. Sarah Lin')
  })

  it('should return custom 404 page for non-existent routes', async () => {
    const res = await app.request('/non-existent-ward')
    expect(res.status).toBe(404)
    const html = await res.text()
    expect(html).toContain('404 — Ward Not Found')
  })
})
