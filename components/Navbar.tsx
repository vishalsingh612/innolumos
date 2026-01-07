
import React from 'react';
import Logo from './Logo';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 border-b border-gray-100 py-3' : 'bg-white py-8'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center">
          <Logo 
            className={scrolled ? "w-28" : "w-36"} 
            showText={true} 
            textColor="text-[#8b2b8d]" 
          />
        </div>
        
        <div className="hidden lg:flex items-center gap-12">
          <a href="#about" className="text-xs font-black text-black hover:text-[#8b2b8d] uppercase tracking-[0.2em]">About</a>
          <a href="#product" className="text-xs font-black text-black hover:text-[#8b2b8d] uppercase tracking-[0.2em]">SmashIQ</a>
          <a href="#features" className="text-xs font-black text-black hover:text-[#8b2b8d] uppercase tracking-[0.2em]">Features</a>
          <a href="#app" className="text-xs font-black text-black hover:text-[#8b2b8d] uppercase tracking-[0.2em]">App</a>
        </div>

        <button className="bg-black text-white px-10 py-4 text-xs font-black uppercase tracking-widest hover:bg-[#8b2b8d]">
          Early Access
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
