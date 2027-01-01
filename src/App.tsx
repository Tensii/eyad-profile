import React from 'react';
import { Analytics } from '@vercel/analytics/react';

import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import HallOfFame from './components/HallOfFame';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <HallOfFame />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <footer className="wrap footer">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} Eyad Ayoub (@Tensi4). All rights reserved.
        </p>
      </footer>
      <Analytics />
    </>
  );
}

export default App;
