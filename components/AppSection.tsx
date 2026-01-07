import React from 'react';

const AppSection: React.FC = () => {
  return (
    <section id="app" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1">
            <h2 className="text-5xl md:text-7xl font-black mb-10 text-black leading-none uppercase tracking-tighter">DATA COMMAND.</h2>
            <p className="text-gray-500 text-xl mb-12 leading-relaxed font-medium">
              The SmashIQ App transforms raw movement into tactical wisdom. Review your games, track your progress, and share with coaches.
            </p>
            
            <ul className="space-y-6 mb-16">
              {[
                "Instant Match Analysis",
                "Deep Technical Coaching",
                "Historical Progress Tracking",
                "Remote Coach Connectivity"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-fuchsia-600 flex-shrink-0"></div>
                  <span className="text-black font-bold uppercase text-lg tracking-tight">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-fuchsia-600">
                Download iOS
              </button>
              <button className="bg-white border-2 border-black text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-50">
                Download Android
              </button>
            </div>
          </div>

          <div className="flex-1">
            <div className="w-[280px] h-[580px] bg-white border-8 border-black rounded-[40px] mx-auto shadow-2xl p-6">
               <div className="h-full border border-gray-100 p-6 flex flex-col justify-between">
                  <div className="text-3xl font-black text-fuchsia-600 tracking-tighter uppercase">IQ 9.2</div>
                  <div className="space-y-4">
                    <div className="h-1 bg-fuchsia-600 w-full"></div>
                    <div className="h-1 bg-gray-100 w-3/4"></div>
                    <div className="h-1 bg-gray-100 w-1/2"></div>
                  </div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Neural Link Active</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;