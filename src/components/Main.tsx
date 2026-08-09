import type { FC, PropsWithChildren } from 'hono/jsx'

export type MainProps = PropsWithChildren<{}>

export const Main: FC<MainProps> = (props) => {
  return (
    <main class="site-main">
      {props.children}
    </main>
  )
}

