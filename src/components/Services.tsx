import React from 'react';
import { servicesData } from '../constants';
import AnimatedSection from './AnimatedSection';

const DottedLine = () => (
  <div className="flex-grow border-b-2 border-dotted border-brand-text-light mx-2"></div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-white">Our Services</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {servicesData.map((category, index) => (
            <AnimatedSection key={category.title}>
                <div 
                    className="bg-brand-card backdrop-blur-lg rounded-3xl p-8 h-full shadow-2xl border border-white/10"
                    style={{ transitionDelay: `${index * 150}ms` }}
                >
                    <h3 className="font-serif text-3xl text-brand-primary mb-6 text-center tracking-wider">{category.title}</h3>
                    <ul className="space-y-4">
                    {category.items.map((service) => (
                        <li key={service.name}>
                        <div className="flex justify-between items-baseline">
                            <span className="font-sans text-brand-text text-lg">{service.name}</span>
                            <DottedLine />
                            <span className="font-sans text-brand-text whitespace-nowrap">{service.duration}' {service.price}€</span>
                        </div>
                        {service.description && (
                            <p className="text-sm text-brand-text-light font-sans mt-1 pl-2">
                            {service.description}
                            </p>
                        )}
                        </li>
                    ))}
                    </ul>
                </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
