import { describe, it, expect } from 'vitest'
import { Header } from './Header.js'
import { Footer } from './Footer.js'
import { Main } from './Main.js'
import { Layout } from './Layout.js'

describe('Base Layout Components Unit Tests', () => {
  it('Header component should render navigation links and logo', async () => {
    const html = String(await <Header />)
    expect(html).toContain('<header class="site-header">')
    expect(html).toContain('class="nav-toggle"')
    expect(html).toContain('AgentClinic')
    expect(html).toContain('href="/"')
    expect(html).toContain('href="/agents"')
    expect(html).toContain('href="/ailments"')
    expect(html).toContain('href="/therapies"')
    expect(html).toContain('href="/dashboard"')
  })

  it('Footer component should render tagline and current year copyright', async () => {
    const html = String(await <Footer />)
    expect(html).toContain('<footer class="site-footer">')
    expect(html).toContain('AgentClinic is open for business')
    expect(html).toContain(new Date().getFullYear().toString())
  })

  it('Main component should wrap children elements', async () => {
    const html = String(
      await (
        <Main>
          <div id="test-child">Child Content</div>
        </Main>
      )
    )
    expect(html).toContain('<main class="site-main">')
    expect(html).toContain('<div id="test-child">Child Content</div>')
  })

  it('Layout component should assemble full HTML document structure', async () => {
    const html = String(
      await (
        <Layout title="Test Page">
          <p>Page Content</p>
        </Layout>
      )
    )
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1.0"')
    expect(html).toContain('<title>Test Page — AgentClinic</title>')
    expect(html).toContain('<link rel="stylesheet" href="/public/css/styles.css"')
    expect(html).toContain('<header class="site-header">')
    expect(html).toContain('<main class="site-main">')
    expect(html).toContain('<p>Page Content</p>')
    expect(html).toContain('<footer class="site-footer">')
  })
})
