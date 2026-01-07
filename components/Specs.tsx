import React from 'react';
import specimg from './image/specs.jpeg';
const specs = [
  { label: "Weight", value: "4U (82g ± 2g)" },
  { label: "Material", value: "HM Graphite" },
  { label: "Sensors", value: "9-Axis IMU" },
  { label: "Connectivity", value: "BT 5.2" },
  { label: "Battery", value: "10 Hours" },
  { label: "Charging", value: "Magnetic" },
  { label: "Tension", value: "32 lbs" },
  { label: "Platform", value: "iOS/Android" }
];

const Specs: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl font-black mb-10 text-black uppercase tracking-tighter">ELITE SPECS.</h2>
            <p className="text-gray-500 text-lg mb-12 font-medium">
              Precision engineering meets high-speed intelligence. The technical foundation of your court domination.
            </p>
            <div className="grid grid-cols-2 gap-x-12 gap-y-12">
              {specs.map((spec, idx) => (
                <div key={idx} className="border-l-2 border-gray-100 pl-6 transition-all duration-300 hover:border-[#8b2b8d]">
                  <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">{spec.label}</div>
                  <div className="text-xl text-black font-black uppercase tracking-tight">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-100 aspect-[4/5] flex items-center justify-center overflow-hidden relative shadow-2xl group">
             <img 
               src={specimg} 
               alt="SmashIQ AI-Powered Racquet Architecture" 
               className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-[4s] group-hover:scale-105"
               loading="lazy"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1617083281297-af330b5d0799?auto=format&fit=crop&w=1200&q=80";
               }}
             />
             <div className="absolute inset-0 bg-gradient-to-tr from-[#8b2b8d]/10 to-transparent pointer-events-none"></div>
             
             {/* Core Blueprint HUD Elements */}
             <div className="absolute inset-0 flex flex-col items-center justify-center p-20">
                <div className="text-center relative z-10 p-10 backdrop-blur-md border border-white/20 bg-white/10 rounded-full w-64 h-64 flex flex-col items-center justify-center shadow-2xl transition-transform duration-700 group-hover:scale-110">
                   <div className="text-[10px] font-black text-black uppercase tracking-[1em] mb-4">Core Blueprint</div>
                   <div className="w-0.5 h-16 bg-black/40 mx-auto mb-4"></div>
                   <div className="text-xs font-bold text-black uppercase tracking-widest">AI INTEGRATED</div>
                </div>
             </div>

             {/* Tech Corners */}
             <div className="absolute top-10 left-10 w-12 h-12 border-t-4 border-l-4 border-black/80"></div>
             <div className="absolute top-10 right-10 w-12 h-12 border-t-4 border-r-4 border-[#8b2b8d]"></div>
             <div className="absolute bottom-10 left-10 w-12 h-12 border-b-4 border-l-4 border-[#8b2b8d]"></div>
             <div className="absolute bottom-10 right-10 w-12 h-12 border-b-4 border-r-4 border-black/80"></div>
             
             {/* Animated Scan Line */}
             <div className="absolute top-0 left-0 w-full h-0.5 bg-fuchsia-500/30 shadow-[0_0_15px_fuchsia] animate-[scan_4s_linear_infinite] pointer-events-none"></div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Specs;