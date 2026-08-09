import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'
import type { Ailment } from '../db/index.js'

export type AilmentsProps = {
  ailments: (Ailment & { agent_count: number; therapies: string[] })[]
  currentPath?: string
}

export const Ailments: FC<AilmentsProps> = ({ ailments, currentPath = '/ailments' }) => {
  return (
    <Layout title="Ailments Catalog" currentPath={currentPath}>
      <section style="margin-bottom: 2rem;">
        <h1 class="hero-title">Ailments Catalog</h1>
        <p class="hero-description">
          Comprehensive diagnostic criteria for common psychological and operational conditions observed in modern AI models.
        </p>
      </section>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem;">
        {ailments.map((ailment) => (
          <div class="card" key={ailment.id} style="display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <span style="font-size: 0.75rem; font-weight: 700; padding: 0.25rem 0.6rem; border-radius: 9999px; background: rgba(249, 115, 22, 0.2); color: var(--primary); border: 1px solid rgba(249, 115, 22, 0.35);">
                  {ailment.severity} Severity
                </span>
                <span style="font-size: 0.85rem; color: var(--text-muted);">
                  {ailment.agent_count} {ailment.agent_count === 1 ? 'agent' : 'agents'} diagnosed
                </span>
              </div>

              <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
                {ailment.name}
              </h2>
              <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
                {ailment.description}
              </p>
            </div>

            {ailment.therapies.length > 0 && (
              <div style="padding-top: 1rem; border-top: 1px solid var(--card-border);">
                <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 600; color: var(--accent); display: block; margin-bottom: 0.35rem;">
                  Mapped Therapies
                </span>
                <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                  {ailment.therapies.map((t) => (
                    <span
                      key={t}
                      style="font-size: 0.8rem; background: rgba(255, 255, 255, 0.05); color: var(--text-main); padding: 0.2rem 0.5rem; border-radius: 0.3rem; border: 1px solid var(--card-border);"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Layout>
  )
}
