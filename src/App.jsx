import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import TechStack from './components/TechStack.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-onyx text-dust selection:bg-accent selection:text-dust">
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-dust focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-onyx focus:outline-none"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
