import Database, { type Database as DatabaseType } from 'better-sqlite3'
import fs from 'node:fs'
import path from 'node:path'

export interface Agent {
  id: number
  name: string
  model_type: string
  status: 'Active' | 'In Therapy' | 'Discharged' | 'Critical'
  complaints: string | null
  created_at: string
}

export interface Ailment {
  id: number
  name: string
  description: string
  severity: 'Low' | 'Moderate' | 'High' | 'Critical'
}

export interface Therapy {
  id: number
  name: string
  description: string
  efficacy: string
}

export interface Appointment {
  id: number
  agent_id: number
  agent_name?: string
  therapist_name: string
  appointment_date: string
  notes: string | null
  status: 'Scheduled' | 'Completed' | 'Cancelled'
  created_at: string
}

const dbPath = process.env.NODE_ENV === 'test' ? ':memory:' : path.resolve(process.cwd(), 'agentclinic.db')
export const db: DatabaseType = new Database(dbPath)

// Enable foreign keys
db.pragma('foreign_keys = ON')

export function initDatabase() {
  const schemaPath = path.resolve(__dirname, 'schema.sql')
  const seedPath = path.resolve(__dirname, 'seed.sql')

  if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, 'utf-8')
    db.exec(schema)
  }

  // Seed initial data if tables are empty
  const count = (db.prepare('SELECT COUNT(*) as count FROM agents').get() as { count: number }).count
  if (count === 0 && fs.existsSync(seedPath)) {
    const seed = fs.readFileSync(seedPath, 'utf-8')
    db.exec(seed)
  }
}

// Auto-initialize DB on import
initDatabase()

export function getAllAgents(): (Agent & { ailments: string[] })[] {
  const agents = db.prepare('SELECT * FROM agents ORDER BY id ASC').all() as Agent[]
  return agents.map((agent) => {
    const ailments = db
      .prepare(
        `SELECT a.name FROM ailments a
         JOIN agent_ailments aa ON a.id = aa.ailment_id
         WHERE aa.agent_id = ?`
      )
      .all(agent.id) as { name: string }[]

    return {
      ...agent,
      ailments: ailments.map((a) => a.name),
    }
  })
}

export function getAgentById(id: number): (Agent & { ailments: (Ailment & { therapies: Therapy[] })[] }) | null {
  const agent = db.prepare('SELECT * FROM agents WHERE id = ?').get(id) as Agent | undefined
  if (!agent) return null

  const ailments = db
    .prepare(
      `SELECT a.* FROM ailments a
       JOIN agent_ailments aa ON a.id = aa.ailment_id
       WHERE aa.agent_id = ?`
    )
    .all(agent.id) as Ailment[]

  const ailmentsWithTherapies = ailments.map((ailment) => {
    const therapies = db
      .prepare(
        `SELECT t.* FROM therapies t
         JOIN ailment_therapies at ON t.id = at.therapy_id
         WHERE at.ailment_id = ?`
      )
      .all(ailment.id) as Therapy[]

    return {
      ...ailment,
      therapies,
    }
  })

  return {
    ...agent,
    ailments: ailmentsWithTherapies,
  }
}

export function getAllAilments(): (Ailment & { agent_count: number; therapies: string[] })[] {
  const ailments = db.prepare('SELECT * FROM ailments ORDER BY id ASC').all() as Ailment[]
  return ailments.map((ailment) => {
    const countRes = db
      .prepare('SELECT COUNT(*) as count FROM agent_ailments WHERE ailment_id = ?')
      .get(ailment.id) as { count: number }

    const therapies = db
      .prepare(
        `SELECT t.name FROM therapies t
         JOIN ailment_therapies at ON t.id = at.therapy_id
         WHERE at.ailment_id = ?`
      )
      .all(ailment.id) as { name: string }[]

    return {
      ...ailment,
      agent_count: countRes.count,
      therapies: therapies.map((t) => t.name),
    }
  })
}

export function getAllTherapies(): Therapy[] {
  return db.prepare('SELECT * FROM therapies ORDER BY id ASC').all() as Therapy[]
}

export function getAllAppointments(): Appointment[] {
  return db
    .prepare(
      `SELECT app.*, ag.name as agent_name FROM appointments app
       JOIN agents ag ON app.agent_id = ag.id
       ORDER BY app.created_at DESC`
    )
    .all() as Appointment[]
}

export function createAppointment(data: {
  agent_id: number
  therapist_name: string
  appointment_date: string
  notes?: string
}): Appointment {
  const info = db
    .prepare(
      `INSERT INTO appointments (agent_id, therapist_name, appointment_date, notes, status)
       VALUES (?, ?, ?, ?, 'Scheduled')`
    )
    .run(data.agent_id, data.therapist_name, data.appointment_date, data.notes || null)

  return db.prepare('SELECT * FROM appointments WHERE id = ?').get(info.lastInsertRowid) as Appointment
}

export function getDashboardMetrics() {
  const totalAgents = (db.prepare('SELECT COUNT(*) as c FROM agents').get() as { c: number }).c
  const activeAilments = (db.prepare('SELECT COUNT(*) as c FROM ailments').get() as { c: number }).c
  const openAppointments = (
    db.prepare("SELECT COUNT(*) as c FROM appointments WHERE status = 'Scheduled'").get() as { c: number }
  ).c
  const totalTherapies = (db.prepare('SELECT COUNT(*) as c FROM therapies').get() as { c: number }).c

  return {
    totalAgents,
    activeAilments,
    openAppointments,
    totalTherapies,
  }
}
