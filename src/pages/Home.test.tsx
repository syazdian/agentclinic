import { describe, it, expect } from 'vitest'
import { Home } from './Home.js'

describe('Home Page Unit Tests', () => {
  it('Home page component should render hero title, status badge, and tagline', async () => {
    const html = String(await <Home />)
    expect(html).toContain('Home — AgentClinic')
    expect(html).toContain('Clinic Status: Active')
    expect(html).toContain('AgentClinic is open for business')
    expect(html).toContain('context-window claustrophobia')
  })
})
