import Header from '@/components/sections/Header'
import Hero from '@/components/sections/Hero'
import Schools from '@/components/sections/Schools'
import Advisor from '@/components/sections/Advisor'
import Budget from '@/components/sections/Budget'
import Process from '@/components/sections/Process'
import Contact from '@/components/sections/Contact'
import Why from '@/components/sections/Why'
import Footer from '@/components/sections/Footer'
import Chatbot from '@/components/sections/Chatbot'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Schools />
        <Advisor />
        <Budget />
        <Process />
        <Contact />
        <Why />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
