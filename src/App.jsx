import { HeroSection } from './components/HeroSection/HeroSection';
import { Navbar } from './components/Navbar/Navbar';
import { ArchitectureNodeMap } from './components/ArchitectureNodeMap/ArchitectureNodeMap';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Education } from './components/Education/Education';
import { Contact } from './components/Contact/Contact';
function App() {

  return (

 <><Navbar />
 
 <main>
 <ArchitectureNodeMap />

      <HeroSection />
        <Projects />
        <Skills />
        <Education />
         <Contact />
    </main></>
  );
}

export default App
