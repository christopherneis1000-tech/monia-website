import React from 'react';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" transform="scale(0.8) rotate(15)"/>
        <path d="M12,2A1,1,0,0,1,12.55,3.45L14.3,7.5,18.8,8.1a1,1,0,0,1,.55,1.7l-3.25,3.15.75,4.45a1,1,0,0,1-1.45,1.05L12,16.4l-3.9,2.05a1,1,0,0,1-1.45-1.05l.75-4.45L4.1,9.8a1,1,0,0,1,.55-1.7L9.2,7.5l1.75-4.05A1,1,0,0,1,12,2Z" fill="white" opacity="0.5" />
    </svg>
);


const Hero: React.FC = () => {
    const scrollToContact = () => {
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center text-white px-4">
      <div className="relative">
        <StarIcon className="absolute -top-12 -left-20 text-white/70 w-16 h-16 animate-pulse" />
        <h1 className="text-7xl md:text-9xl font-script mb-2" style={{ textShadow: '2px 2px 10px rgba(0,0,0,0.5)' }}>
          Monia's
        </h1>
        <StarIcon className="absolute -bottom-8 -right-20 text-white/70 w-12 h-12 animate-pulse delay-500" />
      </div>

      <h2 className="font-serif text-3xl md:text-5xl tracking-widest uppercase mb-2" style={{ textShadow: '1px 1px 8px rgba(0,0,0,0.5)' }}>
        Therapeutic Body Work
      </h2>
      <p className="font-sans text-lg md:text-xl text-brand-text-light mb-8">
        Wellness and Therapy
      </p>
      <button 
        onClick={scrollToContact}
        className="bg-brand-primary/80 hover:bg-brand-primary text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg backdrop-blur-sm"
      >
        Book a Session
      </button>
    </section>
  );
};

export default Hero;
