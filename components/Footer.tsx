
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 text-center text-slate-500">
      <div className="container mx-auto px-6 md:px-12">
        <p>&copy; {new Date().getFullYear()} Sethupathi. All Rights Reserved.</p>
        <p className="text-sm mt-1">Designed & Built with ❤️</p>
      </div>
    </footer>
  );
};

export default Footer;
