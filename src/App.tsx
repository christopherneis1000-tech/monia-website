import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-bg relative min-h-screen">
      
      
       {/* SVG watermark */}
 <svg
  className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
  aria-hidden="true"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <pattern
      id="lotus-watermark"
      width="240"
      height="240"
      patternUnits="userSpaceOnUse"
    >
      {/* Stylized lotus flower - center */}
      <g opacity="0.25">
        <ellipse cx="120" cy="100" rx="30" ry="10" fill="#A1E3D8" />
        <ellipse cx="120" cy="80" rx="17" ry="7" fill="#F7FAFC" />
        <ellipse cx="97" cy="106" rx="10" ry="4" fill="#A1E3D8" />
        <ellipse cx="143" cy="106" rx="10" ry="4" fill="#A1E3D8" />
        <ellipse cx="120" cy="120" rx="14" ry="6" fill="#A1E3D8" />
      </g>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#lotus-watermark)" />
</svg>



  

      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-fixed opacity-10 z-0"></div>
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
