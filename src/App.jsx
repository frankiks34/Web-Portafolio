import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar/Navbar';
import { ArchitectureNodeMap } from './components/ArchitectureNodeMap/ArchitectureNodeMap';
import { HeroSection } from './components/HeroSection/HeroSection';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Education } from './components/Education/Education';
import { Contact } from './components/Contact/Contact';
import { Interactions, ScrollTop, StatsStrip } from './components/Effects/Effects';

function App() {
  return (
    // reducedMotion="user": Framer respeta la preferencia de menos movimiento del sistema
    <MotionConfig reducedMotion="user">
      <a href="#sobre-mi" className="skip-link">
        Saltar al contenido
      </a>
      <Interactions />
      <Navbar />
      <main>
        <ArchitectureNodeMap />
        <HeroSection />
        <StatsStrip />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <ScrollTop />
    </MotionConfig>
  );
}

export default App;