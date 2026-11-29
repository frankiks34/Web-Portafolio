import { Navbar } from './components/Navbar/Navbar';
import { ArchitectureNodeMap } from './components/ArchitectureNodeMap/ArchitectureNodeMap';
import { HeroSection } from './components/HeroSection/HeroSection';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Education } from './components/Education/Education';
import { Contact } from './components/Contact/Contact';

function App() {
  return (
    <>
      <a href="#sobre-mi" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <ArchitectureNodeMap />
        <HeroSection />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;