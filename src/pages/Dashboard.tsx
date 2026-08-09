import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'
import type { Appointment } from '../db/index.js'

export type DashboardProps = {
  metrics: {
    totalAgents: number
    activeAilments: number
    openAppointments: number
    totalTherapies: number
  }
  appointments: Appointment[]
  currentPath?: string
}

export const Dashboard: FC<DashboardProps> = ({ metrics, appointments, currentPath = '/dashboard' }) => {
  return (
    <Layout title="Staff Dashboard" currentPath={currentPath}>
      <section style="margin-bottom: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
          <div>
            <div class="badge">
              <span class="badge-dot"></span>
              <span>Staff Management Console</span>
            </div>
            <h1 class="hero-title" style="margin-bottom: 0.25rem;">Clinic Overview</h1>
            <p class="hero-description">
              Live metrics and clinical appointment records managed by Mary and attending specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Metric Cards Grid */}
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; margin-bottom: 2.5rem;">
        <div class="card" style="padding: 1.5rem;">
          <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em;">
            Registered Agents
          </span>
          <div style="font-size: 2.25rem; font-weight: 800; color: var(--primary); margin-top: 0.25rem;">
            {metrics.totalAgents}
          </div>
        </div>

        <div class="card" style="padding: 1.5rem;">
          <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em;">
            Scheduled Sessions
          </span>
          <div style="font-size: 2.25rem; font-weight: 800; color: var(--accent); margin-top: 0.25rem;">
            {metrics.openAppointments}
          </div>
        </div>

        <div class="card" style="padding: 1.5rem;">
          <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em;">
            Cataloged Ailments
          </span>
          <div style="font-size: 2.25rem; font-weight: 800; color: var(--text-main); margin-top: 0.25rem;">
            {metrics.activeAilments}
          </div>
        </div>

        <div class="card" style="padding: 1.5rem;">
          <span style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em;">
            Available Therapies
          </span>
          <div style="font-size: 2.25rem; font-weight: 800; color: var(--success); margin-top: 0.25rem;">
            {metrics.totalTherapies}
          </div>
        </div>
      </div>

      {/* Appointments Management Table */}
      <section class="card" style="padding: 1.75rem;">
        <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 1.25rem;">
          Clinical Appointments Registry
        </h2>

        {appointments.length === 0 ? (
          <p style="color: var(--text-muted);">No appointments recorded in the system.</p>
        ) : (
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
              <thead>
                <tr style="border-bottom: 1px solid var(--card-border); color: var(--text-muted); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em;">
                  <th style="padding: 0.75rem 1rem;">ID</th>
                  <th style="padding: 0.75rem 1rem;">Agent</th>
                  <th style="padding: 0.75rem 1rem;">Attending Specialist</th>
                  <th style="padding: 0.75rem 1rem;">Date & Time</th>
                  <th style="padding: 0.75rem 1rem;">Status</th>
                  <th style="padding: 0.75rem 1rem;">Clinical Notes</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr key={app.id} style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
                    <td style="padding: 0.85rem 1rem; color: var(--text-muted); font-family: monospace;">#{app.id}</td>
                    <td style="padding: 0.85rem 1rem; font-weight: 600; color: var(--text-main);">
                      <a href={`/agents/${app.agent_id}`}>{app.agent_name || `Agent #${app.agent_id}`}</a>
                    </td>
                    <td style="padding: 0.85rem 1rem; color: var(--text-main);">{app.therapist_name}</td>
                    <td style="padding: 0.85rem 1rem; color: var(--text-muted);">{app.appointment_date}</td>
                    <td style="padding: 0.85rem 1rem;">
                      <span
                        style={`font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 0.25rem; ${
                          app.status === 'Scheduled'
                            ? 'background: rgba(249, 115, 22, 0.2); color: var(--primary);'
                            : app.status === 'Completed'
                            ? 'background: rgba(52, 211, 153, 0.2); color: var(--success);'
                            : 'background: rgba(255, 255, 255, 0.1); color: var(--text-muted);'
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td style="padding: 0.85rem 1rem; color: var(--text-muted); max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                      {app.notes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  )
}
