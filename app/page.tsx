import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Publications from '@/components/Publications'
import Skills from '@/components/Skills'
import Achievements from '@/components/Achievements'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      {/* Background grid */}
      <div className="grid-bg" />

      <Navbar />

      <main>
        <Hero />

        <div className="divider" />
        <About />

        <div className="divider" />
        <Experience />

        <div className="divider" />
        <Projects />

        <div className="divider" />
        <Publications />

        <div className="divider" />
        <Skills />

        <div className="divider" />
        <Achievements />

        <div className="divider" />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
