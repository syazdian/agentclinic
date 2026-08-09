import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout.js'

export type NotFoundProps = {
  currentPath?: string
}

export const NotFound: FC<NotFoundProps> = ({ currentPath }) => {
  return (
    <Layout title="404 Page Not Found" currentPath={currentPath}>
      <section class="card" style="text-align: center; padding: 4rem 2rem;">
        <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🤖❓</span>
        <h1 class="hero-title" style="font-size: 2.5rem; margin-bottom: 0.5rem;">404 — Ward Not Found</h1>
        <p class="hero-description" style="margin: 0 auto 2rem auto;">
          The requested agent clinical page or resource does not exist or has been relocated to another context window.
        </p>
        <a
          href="/"
          style="display: inline-block; background: var(--primary); color: #000000; font-weight: 700; padding: 0.75rem 1.5rem; border-radius: 0.5rem;"
        >
          Return to Clinic Reception &rarr;
        </a>
      </section>
    </Layout>
  )
}
