import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-bg/50 py-6">
      <div className="container mx-auto px-6 text-center text-brand-text-light font-sans">
        <p>&copy; {new Date().getFullYear()} Monia's Therapeutic Body Work. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
