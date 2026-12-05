import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CareerFocus from './components/CareerFocus';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import BeyondScreen from './components/BeyondScreen';
import Recognition from './components/Recognition';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CareerFocus />
        <Projects />
        <Journey />
        <BeyondScreen />
        <Recognition />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
