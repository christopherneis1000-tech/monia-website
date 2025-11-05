import React from 'react';
import AnimatedSection from './AnimatedSection';

const ContactIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-12 h-12 bg-brand-primary/20 text-brand-primary rounded-full flex items-center justify-center mr-4">
    {children}
  </div>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">Get In Touch</h2>
          <p className="text-brand-text-light font-sans mb-12 max-w-2xl mx-auto">
            Ready to schedule your moment of tranquility? Contact me via phone, WhatsApp, or email to book your appointment. I look forward to welcoming you to my studio.
          </p>


          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center">
              <ContactIcon>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </ContactIcon>
              <div>
                <h3 className="font-serif text-xl text-white">Phone</h3>
                <a href="tel:+1234567890" className="text-brand-text-light hover:text-brand-primary transition">+123 456 7890</a>
              </div>
            </div>
            <div className="flex items-center">
              <ContactIcon>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 448 512" fill="currentColor">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.8 0-67.6-9.5-97.8-26.7l-7-4.1-72.5 19 19.3-71.1-4.5-7.4c-18.3-30.7-28-65.4-28-101.3 0-98.5 80.2-178.5 178.5-178.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 98.6-80.3 178.6-178.6 178.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
              </ContactIcon>
              <div>
                <h3 className="font-serif text-xl text-white">WhatsApp</h3>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-brand-text-light hover:text-brand-primary transition">+123 456 7890</a>
              </div>
            </div>
            <div className="flex items-center">
              <ContactIcon>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </ContactIcon>
              <div>
                <h3 className="font-serif text-xl text-white">Email</h3>
                <a href="mailto:hello@moniatherapy.com" className="text-brand-text-light hover:text-brand-primary transition">hello@moniatherapy.com</a>
              </div>
            </div>
          </div>


          
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
