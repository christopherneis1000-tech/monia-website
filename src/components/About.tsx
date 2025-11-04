import React from 'react';
import AnimatedSection from './AnimatedSection';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-bg/50">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
                <img 
                src="https://picsum.photos/seed/moniatherapy/500/500" 
                alt="Monia, the massage therapist" 
                className="rounded-full shadow-2xl w-64 h-64 md:w-full md:h-auto object-cover mx-auto border-4 border-white/10"
                />
            </div>
            <div className="md:w-2/3 text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">About Monia</h2>
                <p className="text-brand-text-light font-sans mb-4 leading-relaxed">
                With over a decade of dedicated experience in therapeutic bodywork, Monia brings a holistic approach to wellness. She believes that massage is not just a luxury, but a vital part of a healthy lifestyle. Her practice is built on the foundation of trust, expertise, and a deep understanding of the human body's needs.
                </p>
                <p className="text-brand-text-light font-sans leading-relaxed">
                Monia is certified in a wide range of modalities, from deep tissue sports massage to gentle, restorative wellness treatments. Her goal is to create a personalized experience for each client, helping them to find relief from pain, reduce stress, and achieve a state of profound relaxation and balance.
                </p>
            </div>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
