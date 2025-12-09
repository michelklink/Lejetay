import React from 'react';
import { SectionId } from '../types';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold text-lg mb-1">Appartement Les Menuires</p>
            <p className="text-sm">© {year} All rights reserved.</p>
          </div>
          
          <nav className="flex gap-6 text-sm">
            <a href={`#${SectionId.HOME}`} className="hover:text-white transition-colors">Home</a>
            <a href={`#${SectionId.APPARTEMENT}`} className="hover:text-white transition-colors">Appartement</a>
            <a href={`#${SectionId.KALENDER}`} className="hover:text-white transition-colors">Prijzen</a>
            <a href={`#${SectionId.CONTACT}`} className="hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
        
        <div className="mt-8 border-t border-gray-800 pt-8 text-center text-xs text-gray-600">
           <p>This site uses local storage to demo the calendar functionality.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
