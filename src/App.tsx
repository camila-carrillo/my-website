import './App.css'

import Navbar from './components/Navbar'
import Ticker from './components/Ticker'
import Hero from './components/Hero'
//import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
//import Footer from './components/Footer'

function App() {

  return (
    <>
    < Navbar />
    <Ticker />
    <main>
      < Hero />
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
