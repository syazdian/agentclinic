import type { FC, PropsWithChildren } from 'hono/jsx'

export const Main: FC<PropsWithChildren> = (props) => {
  return (
    <main class="site-main">
      {props.children}
    </main>
  )
}
