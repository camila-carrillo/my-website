import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatsNew from './components/WhatsNew'
//import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
//import Footer from './components/Footer'

function App() {

  return (
    <>
    < Navbar />
    <main>
      < Hero />
      <WhatsNew />
      {/* <About /> */}
      <Skills />
      <Experience />
      <Projects />
    </main>
    {/* <Footer /> */}
    </>
  )
}

export default App
