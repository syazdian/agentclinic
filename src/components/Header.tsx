import type { FC } from 'hono/jsx'

export const Header: FC = () => {
  return (
    <header class="site-header">
      <div class="header-container">
        <a href="/" class="brand-logo">
          <span class="brand-icon">🏥</span>
          <span>AgentClinic</span>
        </a>
        <nav>
          <ul class="nav-links">
            <li><a href="/" class="nav-link">Home</a></li>
            <li><a href="/agents" class="nav-link">Agents</a></li>
            <li><a href="/ailments" class="nav-link">Ailments</a></li>
            <li><a href="/therapies" class="nav-link">Therapies</a></li>
            <li><a href="/dashboard" class="nav-link">Dashboard</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
