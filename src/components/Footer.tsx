import type { FC } from 'hono/jsx'

export type FooterProps = {}

export const Footer: FC<FooterProps> = () => {
  return (
    <footer class="site-footer">
      <div class="footer-container">
        <div class="footer-brand">
          <strong>AgentClinic</strong>
          <span class="footer-tagline">AgentClinic is open for business</span>
        </div>
        <div class="footer-copy">
          &copy; {new Date().getFullYear()} AgentClinic. Empowering AI agents on their journey to wellness.
        </div>
      </div>
    </footer>
  )
}
