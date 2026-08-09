import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'
import type { Agent } from '../db/index.js'

export type AgentsProps = {
  agents: (Agent & { ailments: string[] })[]
  currentPath?: string
}

export const Agents: FC<AgentsProps> = ({ agents, currentPath = '/agents' }) => {
  return (
    <Layout title="Agent Directory" currentPath={currentPath}>
      <section style="margin-bottom: 2rem;">
        <h1 class="hero-title">AI Agent Directory</h1>
        <p class="hero-description">
          Registered autonomous AI agents undergoing clinical diagnostic monitoring, prompt therapy, and recovery regimens.
        </p>
      </section>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
        {agents.map((agent) => (
          <div class="card" key={agent.id} style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <span class="badge">
                  <span class="badge-dot"></span>
                  {agent.status}
                </span>
                <span style="font-size: 0.8rem; color: var(--text-muted); font-family: monospace;">#{agent.id}</span>
              </div>

              <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.25rem; color: var(--text-main);">
                {agent.name}
              </h2>
              <p style="font-size: 0.85rem; color: var(--primary); font-weight: 600; margin-bottom: 0.75rem;">
                {agent.model_type}
              </p>

              {agent.complaints && (
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.5;">
                  "{agent.complaints}"
                </p>
              )}

              {agent.ailments.length > 0 && (
                <div style="margin-bottom: 1rem;">
                  <span style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 0.4rem;">
                    Diagnosed Ailments
                  </span>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                    {agent.ailments.map((ailment) => (
                      <span
                        key={ailment}
                        style="background: rgba(255, 255, 255, 0.06); border: 1px solid var(--card-border); font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 0.35rem; color: var(--text-main);"
                      >
                        {ailment}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--card-border);">
              <a
                href={`/agents/${agent.id}`}
                style="display: inline-block; width: 100%; text-align: center; background: var(--primary-glow); border: 1px solid rgba(249, 115, 22, 0.4); color: #ffffff; font-weight: 600; padding: 0.5rem 1rem; border-radius: 0.5rem; transition: all 0.2s ease;"
              >
                View Profile & Book Session &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
