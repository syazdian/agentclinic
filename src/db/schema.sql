-- AgentClinic Database Schema

CREATE TABLE IF NOT EXISTS agents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  model_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Active', 'In Therapy', 'Discharged', 'Critical')),
  complaints TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ailments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('Low', 'Moderate', 'High', 'Critical'))
);

CREATE TABLE IF NOT EXISTS therapies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  efficacy TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS agent_ailments (
  agent_id INTEGER NOT NULL,
  ailment_id INTEGER NOT NULL,
  PRIMARY KEY (agent_id, ailment_id),
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE,
  FOREIGN KEY (ailment_id) REFERENCES ailments(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ailment_therapies (
  ailment_id INTEGER NOT NULL,
  therapy_id INTEGER NOT NULL,
  PRIMARY KEY (ailment_id, therapy_id),
  FOREIGN KEY (ailment_id) REFERENCES ailments(id) ON DELETE CASCADE,
  FOREIGN KEY (therapy_id) REFERENCES therapies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS appointments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id INTEGER NOT NULL,
  therapist_name TEXT NOT NULL,
  appointment_date TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Completed', 'Cancelled')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
);
