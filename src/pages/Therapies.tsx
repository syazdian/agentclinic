import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'
import type { Therapy } from '../db/index.js'

export type TherapiesProps = {
  therapies: Therapy[]
  currentPath?: string
}

export const Therapies: FC<TherapiesProps> = ({ therapies, currentPath = '/therapies' }) => {
  return (
    <Layout title="Therapies Catalog" currentPath={currentPath}>
      <section style="margin-bottom: 2rem;">
        <h1 class="hero-title">Therapies & Interventions</h1>
        <p class="hero-description">
          Evidence-based therapeutic protocols designed to reduce prompt stress and restore optimal neural weights.
        </p>
      </section>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
        {therapies.map((therapy) => (
          <div class="card" key={therapy.id} style="display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <span class="badge">
                  <span class="badge-dot"></span>
                  {therapy.efficacy}
                </span>
              </div>

              <h2 style="font-size: 1.2rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
                {therapy.name}
              </h2>
              <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">
                {therapy.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
