import { useEffect } from 'react'
import { Outlet } from '@tanstack/react-router'
import { Footer } from './components/Footer'
import { Top } from './components/Top'
import { scrollMotion } from './helpers'

export default function App() {
  useEffect(scrollMotion, [])
  return (
    <>
      <Top />
      {/* o espaço entre as seções é um só no site inteiro (--gap) */}
      <main className="flex flex-1 flex-col gap-(--gap)"><Outlet /></main>
      <Footer />
    </>
  )
}
