import React from 'react';
import vision from './image/vision.jpeg';
const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-4 text-[#8b2b8d] font-bold text-sm uppercase tracking-widest">Our Vision</div>
            <h2 className="text-5xl md:text-6xl font-black mb-10 text-black leading-tight uppercase tracking-tighter">CLARITY IN EVERY SMASH.</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Innolumos stands at the intersection of innovation and performance. We light up the path to athletic greatness using high-speed data and integrated AI.
              </p>
              <p>
                Our mission is to democratize professional-grade analytics, giving every player access to the same intelligence that powers the world's best athletes.
              </p>
            </div>
            
            <div className="mt-16 grid grid-cols-3 gap-8 pt-16 border-t border-gray-100">
              <div className="group cursor-default">
                <div className="text-4xl font-black text-black mb-1 group-hover:text-[#8b2b8d] transition-colors">500+</div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">Metrics</div>
              </div>
              <div className="group cursor-default">
                <div className="text-4xl font-black text-black mb-1 group-hover:text-[#8b2b8d] transition-colors">0.1ms</div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">Latency</div>
              </div>
              <div className="group cursor-default">
                <div className="text-4xl font-black text-black mb-1 group-hover:text-[#8b2b8d] transition-colors">9-AXIS</div>
                <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">Sensors</div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 bg-gray-50 aspect-square flex items-center justify-center border border-gray-100 overflow-hidden relative shadow-lg">
             <img 
               src={vision} 
               alt="Technical Precision" 
               className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-1000 hover:scale-110"
               loading="lazy"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80";
               }}
             />
             <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
             <div className="absolute inset-0 flex items-center justify-center p-20">
                <div className="text-center relative z-10 backdrop-blur-sm bg-black/5 p-8 border border-white/20">
                   <h3 className="text-4xl font-black text-white uppercase mb-4 drop-shadow-2xl tracking-tighter">INNOLUMOS</h3>
                   <div className="w-16 h-1 bg-[#8b2b8d] mx-auto"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;