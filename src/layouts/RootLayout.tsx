import { Outlet, ScrollRestoration } from "react-router"
import { MainFooter } from "./MainFooter"
import { MainHeader } from "./MainHeader"
import { TopBar } from "./TopBar"

export const RootLayout = () => {
  return (
    <>
      <TopBar />
      <MainHeader />
      <main>
        <Outlet />
      </main>
      <MainFooter />
      <ScrollRestoration />
    </>
  )
}
