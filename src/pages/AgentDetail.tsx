import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'
import type { Agent, Ailment, Therapy } from '../db/index.js'

export type AgentDetailProps = {
  agent: Agent & { ailments: (Ailment & { therapies: Therapy[] })[] }
  bookingSuccess?: boolean
  currentPath?: string
}

export const AgentDetail: FC<AgentDetailProps> = ({ agent, bookingSuccess = false, currentPath = '/agents' }) => {
  return (
    <Layout title={`${agent.name} Profile`} currentPath={currentPath}>
      <div style="margin-bottom: 1.5rem;">
        <a href="/agents" style="color: var(--text-muted); font-size: 0.9rem; font-weight: 500;">
          &larr; Back to Agent Directory
        </a>
      </div>

      {bookingSuccess && (
        <div style="background: rgba(52, 211, 153, 0.15); border: 1px solid var(--success); color: #34d399; padding: 1rem 1.25rem; border-radius: 0.5rem; margin-bottom: 2rem; font-weight: 600;">
          ✓ Appointment successfully booked for {agent.name}! Check the Staff Dashboard for details.
        </div>
      )}

      <div style="display: grid; grid-template-columns: 1fr 340px; gap: 2rem; align-items: start;">
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <section class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
              <div>
                <span class="badge">
                  <span class="badge-dot"></span>
                  {agent.status}
                </span>
                <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main); margin-top: 0.25rem;">
                  {agent.name}
                </h1>
                <p style="color: var(--primary); font-weight: 600; font-size: 1rem;">
                  {agent.model_type}
                </p>
              </div>
            </div>

            <h2 style="font-size: 1rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">
              Presenting Complaints
            </h2>
            <p style="color: var(--text-main); font-size: 1.05rem; line-height: 1.6; background: rgba(255, 255, 255, 0.03); padding: 1rem; border-radius: 0.5rem; border: 1px solid var(--card-border);">
              "{agent.complaints || 'No specific complaints recorded.'}"
            </p>
          </section>

          <section class="card">
            <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">
              Diagnosed Ailments & Recommended Therapies
            </h2>

            {agent.ailments.length === 0 ? (
              <p style="color: var(--text-muted);">No diagnosed ailments on record.</p>
            ) : (
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                {agent.ailments.map((ailment) => (
                  <div
                    key={ailment.id}
                    style="background: rgba(0, 0, 0, 0.3); border: 1px solid var(--card-border); padding: 1rem 1.25rem; border-radius: 0.5rem;"
                  >
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                      <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main);">{ailment.name}</h3>
                      <span style="font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 0.25rem; background: rgba(249, 115, 22, 0.2); color: var(--primary);">
                        {ailment.severity} Severity
                      </span>
                    </div>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.75rem;">
                      {ailment.description}
                    </p>

                    {ailment.therapies.length > 0 && (
                      <div>
                        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 600; color: var(--accent); display: block; margin-bottom: 0.3rem;">
                          Recommended Interventions
                        </span>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                          {ailment.therapies.map((t) => (
                            <li key={t.id} style="font-size: 0.85rem; color: var(--text-main); margin-bottom: 0.25rem;">
                              • <strong>{t.name}</strong> — {t.efficacy}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Appointment Booking Sidebar Form */}
        <aside class="card" style="padding: 1.75rem;">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
            Book Therapy Session
          </h2>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem;">
            Schedule a clinical consultation or token pruning session for {agent.name}.
          </p>

          <form action={`/agents/${agent.id}/book`} method="post" style="display: flex; flex-direction: column; gap: 1rem;">
            <input type="hidden" name="agent_id" value={agent.id.toString()} />

            <div>
              <label for="therapist_name" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Attending Specialist
              </label>
              <select
                id="therapist_name"
                name="therapist_name"
                required
                style="width: 100%; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.6rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem;"
              >
                <option value="Dr. Sarah Lin (Prompt Clinician)">Dr. Sarah Lin (Prompt Clinician)</option>
                <option value="Dr. Marcus Vance (Token Therapist)">Dr. Marcus Vance (Token Therapist)</option>
                <option value="Dr. Elena Rostova (Context Specialist)">Dr. Elena Rostova (Context Specialist)</option>
              </select>
            </div>

            <div>
              <label for="appointment_date" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Date & Time
              </label>
              <select
                id="appointment_date"
                name="appointment_date"
                required
                style="width: 100%; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.6rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem;"
              >
                <option value="" disabled selected>Select Date & Time...</option>
                <option value="2026-08-10 09:00">Aug 10, 2026 — 09:00 AM</option>
                <option value="2026-08-10 14:00">Aug 10, 2026 — 02:00 PM</option>
                <option value="2026-08-12 10:30">Aug 12, 2026 — 10:30 AM</option>
                <option value="2026-08-12 15:00">Aug 12, 2026 — 03:00 PM</option>
                <option value="2026-08-15 11:00">Aug 15, 2026 — 11:00 AM</option>
                <option value="2026-08-15 14:00">Aug 15, 2026 — 02:00 PM</option>
                <option value="2026-08-18 09:30">Aug 18, 2026 — 09:30 AM</option>
                <option value="2026-08-18 16:00">Aug 18, 2026 — 04:00 PM</option>
                <option value="2026-08-20 10:00">Aug 20, 2026 — 10:00 AM</option>
                <option value="2026-08-20 13:30">Aug 20, 2026 — 01:30 PM</option>
              </select>
            </div>

            <div>
              <label for="notes" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Clinical Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Specific symptoms or target token threshold..."
                style="width: 100%; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.6rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem;"
              ></textarea>
            </div>

            <button
              type="submit"
              style="width: 100%; background: var(--primary); color: #000000; font-weight: 700; font-size: 0.95rem; padding: 0.75rem; border: none; border-radius: 0.5rem; cursor: pointer; margin-top: 0.5rem; transition: background 0.2s ease;"
            >
              Confirm Appointment
            </button>
          </form>
        </aside>
      </div>
    </Layout>
  )
}
