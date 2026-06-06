import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import FocusAreas from './components/FocusAreas.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main onClick={() => menuOpen && setMenuOpen(false)}>
        <Hero />
        <About />
        <Projects />
        <FocusAreas />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
