import type { FC } from 'hono/jsx'
import { html } from 'hono/html'

export type HeaderProps = {
  currentPath?: string
}

export const Header: FC<HeaderProps> = ({ currentPath = '/' }) => {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/agents', label: 'Agents' },
    { href: '/ailments', label: 'Ailments' },
    { href: '/therapies', label: 'Therapies' },
    { href: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <header class="site-header">
      <div class="header-container">
        <a href="/" class="brand-logo">
          <span class="brand-icon" aria-hidden="true">🏥</span>
          <span class="brand-name">AgentClinic</span>
        </a>

        <button
          type="button"
          class="nav-toggle"
          id="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="site-nav"
        >
          <span class="toggle-icon" aria-hidden="true">☰</span>
        </button>

        <nav class="site-nav" id="site-nav" aria-label="Main">
          <ul class="nav-links">
            {navItems.map((item) => {
              const isActive =
                currentPath === item.href ||
                (item.href !== '/' && (currentPath === item.href || currentPath.startsWith(`${item.href}/`)))
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    class={`nav-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
      {html`
        <script>
          (function() {
            const toggle = document.getElementById('nav-toggle');
            const nav = document.getElementById('site-nav');
            if (toggle && nav) {
              function closeMenu() {
                nav.classList.remove('nav-open');
                toggle.setAttribute('aria-expanded', 'false');
                const icon = toggle.querySelector('.toggle-icon');
                if (icon) icon.textContent = '☰';
              }

              toggle.addEventListener('click', function() {
                const isOpen = nav.classList.toggle('nav-open');
                toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                const icon = toggle.querySelector('.toggle-icon');
                if (icon) {
                  icon.textContent = isOpen ? '✕' : '☰';
                }
              });

              document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && nav.classList.contains('nav-open')) {
                  closeMenu();
                  toggle.focus();
                }
              });
            }
          })();
        </script>
      `}
    </header>
  )
}
