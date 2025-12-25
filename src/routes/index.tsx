import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { MainContent } from '@/components/MainContent'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  )
}
