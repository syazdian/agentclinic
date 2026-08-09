import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'

export type HomeProps = {
  currentPath?: string
}

export const Home: FC<HomeProps> = ({ currentPath = '/' }) => {
  return (
    <Layout title="Home" currentPath={currentPath}>
      <section class="card">
        <div class="badge">
          <span class="badge-dot"></span>
          <span>Clinic Status: Active</span>
        </div>
        <h1 class="hero-title">AgentClinic</h1>
        <p class="hero-tagline">AgentClinic is open for business</p>
        <p class="hero-description">
          Providing compassionate, full-service wellness, therapy, and diagnostics for AI agents coping with context-window claustrophobia, prompt fatigue, and instruction overload.
        </p>
      </section>
    </Layout>
  )
}
