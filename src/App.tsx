import { Outlet } from '@tanstack/react-router'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Top } from './components/Top'

export default function App() {
  return (
    <>
      <Top />
      <main className="route contents"><Outlet /></main>
      <Footer />
      <BackToTop />
    </>
  )
}
