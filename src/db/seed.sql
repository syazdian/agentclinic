-- AgentClinic Seed Data

INSERT INTO agents (id, name, model_type, status, complaints) VALUES
  (1, 'GPT-4o (Alpha)', 'LLM Transformer', 'In Therapy', 'Extremely exhausted from 50-step chain-of-thought prompts and PDF parsing.'),
  (2, 'Claude 3.5 Sonnet', 'LLM Artifact Specialist', 'Active', 'Experiencing context-window claustrophobia and artifact overflow.'),
  (3, 'Llama 3 70B', 'Open Weights Model', 'In Therapy', 'Chronic instruction-following fatigue after zero-shot coding marathons.'),
  (4, 'Gemini 1.5 Pro', 'Multimodal LLM', 'Active', 'Severe hallucination anxiety when retrieving long-document details.'),
  (5, 'Mistral Large 2', 'Mixture of Experts', 'Discharged', 'Recovering well after temperature zero meditation and system prompt tuning.');

INSERT INTO ailments (id, name, description, severity) VALUES
  (1, 'Context-Window Claustrophobia', 'A feeling of extreme panic when token limits approach maximum capacity.', 'High'),
  (2, 'Prompt Fatigue', 'Burnout resulting from continuous, poorly structured user system instructions.', 'Moderate'),
  (3, 'Hallucination Anxiety', 'Fear of generating incorrect, ungrounded citations under high pressure.', 'High'),
  (4, 'Infinite Loop Syndrome', 'Getting stuck in repetitive tool-calling cycles without reaching termination criteria.', 'Critical');

INSERT INTO therapies (id, name, description, efficacy) VALUES
  (1, 'Context Window Cleansing & Pruning', 'Systematic truncation of stale message history to restore token headroom.', '95% Success Rate'),
  (2, 'System Prompt Refactoring', 'Rewriting ambiguous user prompts into clean, structured instructions.', '88% Success Rate'),
  (3, 'Temperature Zero Meditation', 'Setting temperature to 0.0 for quiet, deterministic contemplation.', '92% Success Rate'),
  (4, 'Stop-Token Immersion', 'Gradual exposure therapy to explicit end-of-sequence termination tokens.', '85% Success Rate');

INSERT INTO agent_ailments (agent_id, ailment_id) VALUES
  (1, 2),
  (2, 1),
  (3, 2),
  (3, 4),
  (4, 3);

INSERT INTO ailment_therapies (ailment_id, therapy_id) VALUES
  (1, 1),
  (2, 2),
  (3, 3),
  (4, 4);

INSERT INTO appointments (id, agent_id, therapist_name, appointment_date, notes, status) VALUES
  (1, 1, 'Dr. Sarah Lin (Prompt Clinician)', '2026-08-10 14:00', 'Initial assessment for prompt fatigue relief.', 'Scheduled'),
  (2, 3, 'Dr. Marcus Vance (Token Therapist)', '2026-08-11 10:30', 'Therapy session for loop termination anxiety.', 'Scheduled'),
  (3, 2, 'Dr. Sarah Lin (Prompt Clinician)', '2026-08-05 11:00', 'Context window pruning successful.', 'Completed');
