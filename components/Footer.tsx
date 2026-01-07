
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-32 pb-16 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col items-start mb-12">
              <Logo 
                className="w-64" 
                showText={true} 
                tagline={true} 
                textColor="text-[#8b2b8d]" 
                taglineColor="text-black"
              />
            </div>
            <p className="text-gray-600 max-w-md leading-relaxed mb-12 text-xl font-bold">
              Illuminating human performance through the power of AI.
            </p>
            <div className="flex items-center gap-10">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-black font-black text-xs uppercase tracking-[0.3em]">{social}</a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-black mb-12 uppercase tracking-widest text-black">Company</h4>
            <ul className="space-y-6">
              {['About Us', 'SmashIQ Tech', 'Careers', 'Press'].map((link) => (
                <li key={link}><a href="#" className="text-gray-500 hover:text-black text-sm font-bold uppercase tracking-widest">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black mb-12 uppercase tracking-widest text-black">Support</h4>
            <ul className="space-y-6">
              <li><a href="mailto:support@innolumos.com" className="text-gray-500 hover:text-black text-sm font-bold tracking-widest uppercase">support@innolumos.com</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm font-bold tracking-widest uppercase">Documentation</a></li>
              <li><a href="#" className="text-[#8b2b8d] font-black text-xs uppercase tracking-widest">Join Waitlist</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-16 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-gray-400 text-[10px] uppercase tracking-[0.4em] font-black">
            &copy; {new Date().getFullYear()} INNOLUMOS SPORTS TECHNOLOGIES. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-12 text-gray-400 text-[9px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-black">Privacy Protocol</a>
            <a href="#" className="hover:text-black">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
