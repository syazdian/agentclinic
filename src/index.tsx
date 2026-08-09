import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Home } from './pages/Home.js'
import { Agents } from './pages/Agents.js'
import { AgentDetail } from './pages/AgentDetail.js'
import { Ailments } from './pages/Ailments.js'
import { Therapies } from './pages/Therapies.js'
import { Dashboard } from './pages/Dashboard.js'
import { NotFound } from './pages/NotFound.js'
import {
  getAllAgents,
  getAgentById,
  getAllAilments,
  getAllTherapies,
  getAllAppointments,
  createAppointment,
  getDashboardMetrics,
} from './db/index.js'

export const app = new Hono()

app.use('/public/*', serveStatic({ root: './' }))

// Home Route
app.get('/', (c) => {
  return c.html(<Home currentPath={c.req.path} />)
})

// Agents Directory Route
app.get('/agents', (c) => {
  const agents = getAllAgents()
  return c.html(<Agents agents={agents} currentPath={c.req.path} />)
})

// Agent Profile Route
app.get('/agents/:id', (c) => {
  const id = Number(c.req.param('id'))
  if (isNaN(id)) return c.notFound()

  const agent = getAgentById(id)
  if (!agent) return c.notFound()

  const booked = c.req.query('booked') === 'true'
  return c.html(<AgentDetail agent={agent} bookingSuccess={booked} currentPath="/agents" />)
})

// Book Appointment POST Handler
app.post('/agents/:id/book', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()

  const therapist_name = String(body['therapist_name'] || '')
  const appointment_date = String(body['appointment_date'] || '')
  const notes = String(body['notes'] || '')

  if (!therapist_name || !appointment_date) {
    return c.text('Missing required appointment fields', 400)
  }

  createAppointment({
    agent_id: id,
    therapist_name,
    appointment_date,
    notes,
  })

  return c.redirect(`/agents/${id}?booked=true`)
})

// Ailments Catalog Route
app.get('/ailments', (c) => {
  const ailments = getAllAilments()
  return c.html(<Ailments ailments={ailments} currentPath={c.req.path} />)
})

// Therapies Catalog Route
app.get('/therapies', (c) => {
  const therapies = getAllTherapies()
  return c.html(<Therapies therapies={therapies} currentPath={c.req.path} />)
})

// Staff Dashboard Route
app.get('/dashboard', (c) => {
  const metrics = getDashboardMetrics()
  const appointments = getAllAppointments()
  return c.html(<Dashboard metrics={metrics} appointments={appointments} currentPath={c.req.path} />)
})

// Custom 404 Handler
app.notFound((c) => {
  return c.html(<NotFound currentPath={c.req.path} />, 404)
})

// Global Error Handler
app.onError((err, c) => {
  console.error('Unhandled Server Error:', err)
  return c.html(
    <NotFound currentPath={c.req.path} />,
    500
  )
})

const port = Number(process.env.PORT) || 3000

if (process.env.NODE_ENV !== 'test') {
  console.log(`AgentClinic server is running on port ${port}`)
  serve({
    fetch: app.fetch,
    port,
  })
}
