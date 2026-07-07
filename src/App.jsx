import "./style.css"; 
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills"
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

function App() {      
  return (
    <>
      <div className="bg">
        <div className="orb a"></div>
        <div className="orb b"></div>
        <div className="orb c"></div>
      </div>

      <Navbar/>
      
      <Hero />

      <Skills />

      <Experience />

      <Projects />

      <Contacts />

      <Footer />
    </>
  )
}

export default App;