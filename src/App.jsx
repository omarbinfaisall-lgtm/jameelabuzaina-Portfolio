import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Volunteering from './components/Volunteering';
import { Awards, Certificates } from './components/AwardsCerts';
import Contact from './components/Contact';
import Navbar from './components/Navbar';

function App() {
  const [theme, setTheme] = useState('light'); // Default to light

  useEffect(() => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="App">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Volunteering />
      <Awards />
      <Certificates />
      <Contact />

      <footer style={{
        textAlign: 'center',
        padding: '40px 20px',
        backgroundColor: 'var(--secondary-bg)',
        color: 'var(--text-light)',
        fontSize: '14px',
        borderTop: '1px solid var(--border-color)'
      }}>
        <p>&copy; {new Date().getFullYear()} Jameel Abu Zaina. Mechanical Engineer.</p>
      </footer>
    </div>
  );
}

export default App;
