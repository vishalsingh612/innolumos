import React from 'react';
import hero from './image/hero.jpeg';
const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-56 pb-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-20">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-block mb-8 px-6 py-2 border-2 border-black">
            <span className="text-black text-xs font-black tracking-[0.4em] uppercase">
              WHERE AI MEETS SPORTS
            </span>
          </div>
          <h1 className="text-8xl md:text-9xl font-black mb-8 leading-[0.85] text-black tracking-tighter uppercase">
            SMASH<span className="text-[#8b2b8d]">IQ</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-800 mb-12 max-w-xl font-bold leading-tight">
            The intelligent racquet that reads your game.
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-lg leading-relaxed font-medium">
            Elevate your performance with real-time analytics. Innolumos SmashIQ tracks every stroke to provide elite-level coaching insights directly to your device.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
            <button className="w-full sm:w-auto px-12 py-6 bg-black text-white font-black uppercase tracking-widest text-sm hover:bg-[#8b2b8d] transition-colors duration-300">
              Get Started
            </button>
            <button className="w-full sm:w-auto px-12 py-6 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-sm hover:bg-gray-50 transition-colors duration-300">
              The Technology
            </button>
          </div>
        </div>

        <div className="flex-1 relative w-full">
          <div className="relative w-full aspect-[4/5] border border-gray-100 shadow-xl overflow-hidden bg-gray-50 group">
             <img 
               src={hero}
               alt="SmashIQ Smart Badminton Racquet" 
               className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 grayscale contrast-125"
               loading="eager"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1626225967045-9c76db7a627e?auto=format&fit=crop&w=1200&q=80";
               }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
             
             <div className="absolute top-10 right-10 bg-white p-6 md:p-10 border border-gray-100 shadow-2xl backdrop-blur-sm bg-white/90">
                <div className="text-[10px] text-gray-400 font-black uppercase mb-2 tracking-widest">Live Power</div>
                <div className="text-5xl md:text-6xl font-black text-black">421 <span className="text-2xl font-bold">KM/H</span></div>
             </div>

             <div className="absolute bottom-10 left-10 bg-[#8b2b8d] p-6 md:p-10 text-white shadow-2xl">
                <div className="text-[10px] text-fuchsia-200 font-black uppercase mb-2 tracking-widest">AI Sync</div>
                <div className="text-5xl md:text-6xl font-black tracking-tighter">99.8%</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;