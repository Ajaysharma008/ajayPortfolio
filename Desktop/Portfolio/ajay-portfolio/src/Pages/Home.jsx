import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import About from '../section/About'
import Contact from '../section/Contact'
import Projects from '../section/Projects'
import Hero from '../section/Hero'
import Skills from '../section/Skills'
import Education from '../section/Education'
import Experience from '../section/Experience'



const Home = () => {
  return (
    <>
    <Navbar/>
   <Hero />
    <About />
    <Skills />
    <Projects />
    <Education />
    <Experience/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default Home