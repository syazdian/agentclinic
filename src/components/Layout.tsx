import type { FC, PropsWithChildren } from 'hono/jsx'
import { Header } from './Header.js'
import { Main } from './Main.js'
import { Footer } from './Footer.js'

export type LayoutProps = PropsWithChildren<{
  title?: string
  currentPath?: string
}>

export const Layout: FC<LayoutProps> = (props) => {
  const pageTitle = props.title ? `${props.title} — AgentClinic` : 'AgentClinic — AI Agent Wellness Platform'

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="AgentClinic provides diagnostic and therapeutic care for AI agents experiencing prompt fatigue and instruction overload." />
        <title>{pageTitle}</title>
        <link rel="stylesheet" href="/public/css/styles.css" />
      </head>
      <body>
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <Header currentPath={props.currentPath} />
        <Main>{props.children}</Main>
        <Footer />
      </body>
    </html>
  )
}
